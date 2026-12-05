import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

type Language = 'en' | 'hi' | 'hinglish';
type RoleContext = 'visitor' | 'farmer' | 'buyer' | 'transport';
type PageRoute =
  | 'landing'
  | 'login'
  | 'register'
  | 'farmer'
  | 'buyer'
  | 'transport'
  | 'marketplace'
  | 'price-agent'
  | 'voice'
  | 'orders';

interface ChatHistoryTurn {
  sender: 'user' | 'assistant';
  text: string;
}

interface SafeCropSummary {
  name: string;
  district: string;
  quantityQuintals: number;
  askingPricePerQuintal: number;
  category: string;
}

interface SafeOrderSummary {
  id: string;
  cropTitle: string;
  quantityQuintals: number;
  currentStage: string;
}

interface SafeUserContext {
  role: RoleContext;
  location?: string;
  currentRoute: PageRoute;
  availableCrops?: SafeCropSummary[];
  userOrders?: SafeOrderSummary[];
  openTransportCount?: number;
}

interface AgmarknetRecord {
  state: string;
  district: string;
  market: string;
  commodity: string;
  variety: string;
  arrivalDate: string;
  minPrice: string;
  maxPrice: string;
  modalPrice: string;
}

interface AgmarknetResult {
  connected: boolean;
  source: string;
  commodity: string | null;
  records: AgmarknetRecord[];
  note: string;
}

const VALID_LANGUAGES = new Set<Language>(['en', 'hi', 'hinglish']);
const VALID_ROLES = new Set<RoleContext>(['visitor', 'farmer', 'buyer', 'transport']);
const VALID_ROUTES = new Set<PageRoute>([
  'landing',
  'login',
  'register',
  'farmer',
  'buyer',
  'transport',
  'marketplace',
  'price-agent',
  'voice',
  'orders',
]);
const VALID_CATEGORIES = new Set(['grains', 'pulses', 'oilseeds', 'vegetables']);
const VALID_GRADES = new Set(['Grade A', 'Grade B', 'FAQ']);

const COMMODITY_KEYWORDS: Array<{ pattern: RegExp; agmarknetName: string }> = [
  { pattern: /\b(potato|potatoes|aloo|alu)\b|आलू/i, agmarknetName: 'Potato' },
  { pattern: /\b(wheat|gehun|gehu|kanak)\b|गेहूं|गेंहू/i, agmarknetName: 'Wheat' },
  { pattern: /\b(onion|onions|pyaaz|pyaz|kanda)\b|प्याज|प्याज़/i, agmarknetName: 'Onion' },
  { pattern: /\b(mustard|sarson|sarso)\b|सरसों/i, agmarknetName: 'Mustard' },
  { pattern: /\b(paddy|rice|dhan|chawal|basmati)\b|धान|चावल/i, agmarknetName: 'Paddy(Dhan)(Common)' },
  { pattern: /\b(soybean|soya|soyabean)\b|सोयाबीन/i, agmarknetName: 'Soyabean' },
  { pattern: /\b(chickpea|chana|gram)\b|चना/i, agmarknetName: 'Bengal Gram(Gram)(Whole)' },
  { pattern: /\b(tomato|tomatoes|tamatar)\b|टमाटर/i, agmarknetName: 'Tomato' },
  { pattern: /\b(maize|corn|makka)\b|मक्का/i, agmarknetName: 'Maize' },
  { pattern: /\b(cotton|kapas)\b|कपास/i, agmarknetName: 'Cotton' },
];

function sanitizeShortText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen);
}

function detectCommodity(text: string): string | null {
  for (const item of COMMODITY_KEYWORDS) {
    if (item.pattern.test(text)) {
      return item.agmarknetName;
    }
  }
  return null;
}

function isPriceRelatedQuery(text: string): boolean {
  return /\b(price|rate|mandi|bhav|market|cost|kitna|daam|kya chal|agmarknet|msp)\b|भाव|दाम|मंडी|रेट/i.test(
    text
  );
}

async function fetchAgmarknetPrices(
  commodity: string,
  state?: string
): Promise<AgmarknetResult> {
  const apiKey = process.env.DATA_GOV_API_KEY?.trim() || '';
  if (!apiKey || apiKey === 'MY_DATA_GOV_API_KEY') {
    return {
      connected: false,
      source: 'AGMARKNET / data.gov.in',
      commodity,
      records: [],
      note: 'Official AGMARKNET / data.gov.in live feed is not connected (DATA_GOV_API_KEY is not configured on the server).',
    };
  }

  const cleanCommodity = commodity.replace(/[^a-zA-Z0-9 ()/-]/g, '').trim().slice(0, 60);
  if (!cleanCommodity) {
    return {
      connected: true,
      source: 'AGMARKNET / data.gov.in',
      commodity: null,
      records: [],
      note: 'No valid commodity name was detected for AGMARKNET lookup.',
    };
  }

  const params = new URLSearchParams({
    'api-key': apiKey,
    format: 'json',
    limit: '5',
    'filters[commodity]': cleanCommodity,
  });

  if (state) {
    const cleanState = state.replace(/[^a-zA-Z0-9 -]/g, '').trim().slice(0, 40);
    if (cleanState) {
      params.set('filters[state]', cleanState);
    }
  }

  const endpoint = `https://api.data.gov.in/resource/9ef8268-d588-465a-a308-a864a43d0070?${params.toString()}`;

  try {
    const response = await fetch(endpoint, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      return {
        connected: false,
        source: 'AGMARKNET / data.gov.in',
        commodity: cleanCommodity,
        records: [],
        note: `AGMARKNET / data.gov.in returned status ${response.status}. Live mandi rates could not be retrieved right now.`,
      };
    }

    const payload = (await response.json()) as {
      records?: Array<Record<string, unknown>>;
    };

    const rawRecords = Array.isArray(payload.records) ? payload.records : [];
    const records: AgmarknetRecord[] = rawRecords.slice(0, 5).map((r) => ({
      state: sanitizeShortText(r.state, 40),
      district: sanitizeShortText(r.district, 40),
      market: sanitizeShortText(r.market, 60),
      commodity: sanitizeShortText(r.commodity, 60),
      variety: sanitizeShortText(r.variety, 40),
      arrivalDate: sanitizeShortText(r.arrival_date, 25),
      minPrice: sanitizeShortText(String(r.min_price ?? ''), 16),
      maxPrice: sanitizeShortText(String(r.max_price ?? ''), 16),
      modalPrice: sanitizeShortText(String(r.modal_price ?? ''), 16),
    }));

    return {
      connected: true,
      source: 'AGMARKNET / data.gov.in',
      commodity: cleanCommodity,
      records,
      note:
        records.length > 0
          ? `Retrieved ${records.length} official AGMARKNET record(s) for ${cleanCommodity} (prices in INR per quintal).`
          : `Official AGMARKNET / data.gov.in is connected, but returned 0 records for ${cleanCommodity} today.`,
    };
  } catch {
    return {
      connected: false,
      source: 'AGMARKNET / data.gov.in',
      commodity: cleanCommodity,
      records: [],
      note: 'Could not reach official AGMARKNET / data.gov.in endpoint within timeout.',
    };
  }
}

function sanitizeUserContext(raw: unknown): SafeUserContext {
  if (!raw || typeof raw !== 'object') {
    return { role: 'visitor', currentRoute: 'landing' };
  }
  const obj = raw as Record<string, unknown>;
  const role: RoleContext = VALID_ROLES.has(obj.role as RoleContext)
    ? (obj.role as RoleContext)
    : 'visitor';
  const currentRoute: PageRoute = VALID_ROUTES.has(obj.currentRoute as PageRoute)
    ? (obj.currentRoute as PageRoute)
    : 'landing';
  const location = sanitizeShortText(obj.location, 80) || undefined;

  const availableCrops: SafeCropSummary[] = Array.isArray(obj.availableCrops)
    ? obj.availableCrops.slice(0, 8).flatMap((item) => {
        if (!item || typeof item !== 'object') return [];
        const c = item as Record<string, unknown>;
        const name = sanitizeShortText(c.name, 60);
        const district = sanitizeShortText(c.district, 60);
        const category = sanitizeShortText(c.category, 30);
        const quantityQuintals = Number(c.quantityQuintals);
        const askingPricePerQuintal = Number(c.askingPricePerQuintal);
        if (!name || !Number.isFinite(quantityQuintals) || !Number.isFinite(askingPricePerQuintal)) {
          return [];
        }
        return [
          {
            name,
            district,
            category,
            quantityQuintals: Math.max(0, Math.round(quantityQuintals)),
            askingPricePerQuintal: Math.max(0, Math.round(askingPricePerQuintal)),
          },
        ];
      })
    : [];

  const userOrders: SafeOrderSummary[] =
    role !== 'visitor' && Array.isArray(obj.userOrders)
      ? obj.userOrders.slice(0, 5).flatMap((item) => {
          if (!item || typeof item !== 'object') return [];
          const o = item as Record<string, unknown>;
          const id = sanitizeShortText(o.id, 30);
          const cropTitle = sanitizeShortText(o.cropTitle, 60);
          const currentStage = sanitizeShortText(o.currentStage, 30);
          const quantityQuintals = Number(o.quantityQuintals);
          if (!id || !cropTitle || !Number.isFinite(quantityQuintals)) return [];
          return [
            {
              id,
              cropTitle,
              quantityQuintals: Math.max(0, Math.round(quantityQuintals)),
              currentStage,
            },
          ];
        })
      : [];

  const openTransportCount =
    typeof obj.openTransportCount === 'number' && Number.isFinite(obj.openTransportCount)
      ? Math.max(0, Math.round(obj.openTransportCount))
      : undefined;

  return {
    role,
    location,
    currentRoute,
    availableCrops,
    userOrders,
    openTransportCount,
  };
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '32kb' }));

  // Official AGMARKNET / data.gov.in proxy route (used by chatbot and optional Price Agent integration)
  app.get('/api/mandi-prices', async (req: Request, res: Response) => {
    const commodity = sanitizeShortText(req.query.commodity, 60);
    const state = sanitizeShortText(req.query.state, 40) || undefined;
    if (!commodity) {
      res.status(400).json({ error: 'Please provide a commodity query parameter.' });
      return;
    }
    const result = await fetchAgmarknetPrices(commodity, state);
    res.json(result);
  });

  // Main FasalDeal Assistant Gemini conversation endpoint
  app.post('/api/chat', async (req: Request, res: Response) => {
    const geminiKey = process.env.GEMINI_API_KEY?.trim() || '';
    if (!geminiKey || geminiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error: 'Gemini AI is not configured on the server (missing GEMINI_API_KEY).',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    const message = sanitizeShortText(body?.message, 1000);
    if (!message) {
      res.status(400).json({ error: 'Message cannot be empty.' });
      return;
    }

    const language: Language = VALID_LANGUAGES.has(body?.language as Language)
      ? (body?.language as Language)
      : 'en';

    const history: ChatHistoryTurn[] = Array.isArray(body?.history)
      ? body.history.slice(-10).flatMap((turn) => {
          if (!turn || typeof turn !== 'object') return [];
          const t = turn as Record<string, unknown>;
          const sender = t.sender === 'user' || t.sender === 'assistant' ? t.sender : null;
          const text = sanitizeShortText(t.text, 800);
          if (!sender || !text) return [];
          return [{ sender, text }];
        })
      : [];

    const userContext = sanitizeUserContext(body?.userContext);

    // Check if user is asking about mandi/market prices and query official AGMARKNET / data.gov.in
    const detectedCommodity = detectCommodity(message);
    const priceQuery = isPriceRelatedQuery(message) || Boolean(detectedCommodity);
    let agmarknetResult: AgmarknetResult | null = null;
    if (priceQuery) {
      agmarknetResult = await fetchAgmarknetPrices(detectedCommodity || 'Potato');
    }

    const languageInstruction =
      language === 'hi'
        ? 'Reply strictly in simple, warm, everyday Hindi (Devanagari script) easy for rural farmers.'
        : language === 'hinglish'
        ? 'Reply strictly in friendly Hinglish (natural Hindi written in simple English/Roman letters, e.g. "Aap Farmer Dashboard mein jaakar fasal list kar sakte hain").'
        : 'Reply in clear, simple, warm English suitable for first-time smartphone users.';

    const systemInstruction = [
      'You are "FasalDeal Assistant", the helpful assistant inside the FasalDeal agricultural marketplace.',
      languageInstruction,
      'Keep replies short (2 to 4 concise sentences), friendly, practical, and easy to read on mobile.',
      'Tailor help to the user role in context:',
      '- farmer: help add crop listings (optionally suggest prefillCrop values if they mention crop name/quantity/price, always requiring confirmation before publishing), understand buyer offers, and check mandi price info.',
      '- buyer: help search crops on Marketplace, compare available demonstration listings from context, and track orders.',
      '- transport: help understand open pickup requests, manage/understand fare quotations, and update delivery milestones.',
      '- visitor: explain simply how FasalDeal connects Farmers, Buyers, and Transport Partners and how to register.',
      'STRICT TRUTHFULNESS RULES:',
      '1. NEVER invent live mandi prices, fake AGMARKNET numbers, fake orders, or fake truck availability.',
      '2. For market/mandi price questions, check ONLY the AGMARKNET_DATA object provided in the context. If AGMARKNET_DATA.connected is false or records is empty, clearly state in simple words that live official AGMARKNET/data.gov.in mandi prices are not currently connected or available today, and suggest opening the AI Price Agent page for sample/demo reference guidance.',
      '3. Be clear that Marketplace listings/orders shown in this preview are demonstration records unless real live data is connected.',
      '4. NEVER claim any listing was published, order was placed, payment was processed, or status was changed automatically. Tell the user they must confirm on the page.',
      '5. Never ask for or expose private phone numbers or credentials.',
      'Available routes you may set in suggestedRoute: landing, login, register, farmer, buyer, transport, marketplace, price-agent, voice, orders.',
    ].join('\n');

    const promptPayload = {
      userMessage: message,
      recentHistory: history,
      appContext: {
        role: userContext.role,
        currentRoute: userContext.currentRoute,
        userLocation: userContext.location || null,
        demonstrationMarketplaceLots: userContext.availableCrops || [],
        sessionOrders: userContext.userOrders || [],
        openTransportPickupRequestsCount: userContext.openTransportCount ?? null,
      },
      AGMARKNET_DATA: agmarknetResult,
    };

    try {
      const ai = new GoogleGenAI({
        apiKey: geminiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: JSON.stringify(promptPayload),
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description: 'Short, friendly answer in the requested language.',
              },
              suggestedRoute: {
                type: Type.STRING,
                description:
                  'Optional FasalDeal route to open: landing, login, register, farmer, buyer, transport, marketplace, price-agent, voice, or orders.',
              },
              suggestedActionLabel: {
                type: Type.STRING,
                description: 'Short button text in the requested language for the suggested action.',
              },
              requiresConfirmation: {
                type: Type.BOOLEAN,
                description: 'True when proposing navigation to a form or prefilling crop fields.',
              },
              prefillCrop: {
                type: Type.OBJECT,
                description:
                  'Optional draft crop listing fields only when a user asks to list/sell a specific crop. User must confirm before publishing.',
                properties: {
                  cropName: { type: Type.STRING },
                  variety: { type: Type.STRING },
                  category: { type: Type.STRING },
                  quantityQuintals: { type: Type.NUMBER },
                  askingPricePerQuintal: { type: Type.NUMBER },
                  grade: { type: Type.STRING },
                },
              },
            },
            required: ['reply'],
          },
        },
      });

      const rawText = response.text?.trim() || '';
      if (!rawText) {
        res.status(502).json({ error: 'Empty response received from Gemini AI.' });
        return;
      }

      let parsed: Record<string, unknown>;
      try {
        parsed = JSON.parse(rawText) as Record<string, unknown>;
      } catch {
        res.json({
          reply: rawText,
          requiresConfirmation: false,
          priceDataStatus: agmarknetResult
            ? { connected: agmarknetResult.connected, source: agmarknetResult.source }
            : null,
        });
        return;
      }

      const reply = sanitizeShortText(parsed.reply, 1400) || rawText;
      const rawRoute = sanitizeShortText(parsed.suggestedRoute, 30) as PageRoute;
      const suggestedRoute = VALID_ROUTES.has(rawRoute) ? rawRoute : undefined;
      const suggestedActionLabel = sanitizeShortText(parsed.suggestedActionLabel, 60) || undefined;
      const requiresConfirmation = Boolean(parsed.requiresConfirmation);

      let prefillCrop:
        | {
            cropName?: string;
            variety?: string;
            category?: string;
            quantityQuintals?: number;
            askingPricePerQuintal?: number;
            grade?: string;
          }
        | undefined;

      if (parsed.prefillCrop && typeof parsed.prefillCrop === 'object') {
        const pc = parsed.prefillCrop as Record<string, unknown>;
        const cropName = sanitizeShortText(pc.cropName, 50) || undefined;
        const variety = sanitizeShortText(pc.variety, 40) || undefined;
        const cat = sanitizeShortText(pc.category, 20);
        const category = VALID_CATEGORIES.has(cat) ? cat : undefined;
        const grd = sanitizeShortText(pc.grade, 15);
        const grade = VALID_GRADES.has(grd) ? grd : undefined;
        const q = Number(pc.quantityQuintals);
        const p = Number(pc.askingPricePerQuintal);
        const quantityQuintals = Number.isFinite(q) && q > 0 ? Math.round(q) : undefined;
        const askingPricePerQuintal = Number.isFinite(p) && p >= 100 ? Math.round(p) : undefined;

        if (cropName || quantityQuintals || askingPricePerQuintal) {
          prefillCrop = {
            cropName,
            variety,
            category,
            quantityQuintals,
            askingPricePerQuintal,
            grade,
          };
        }
      }

      res.json({
        reply,
        suggestedRoute,
        suggestedActionLabel,
        requiresConfirmation: Boolean(requiresConfirmation || prefillCrop),
        prefillCrop,
        priceDataStatus: agmarknetResult
          ? {
              connected: agmarknetResult.connected,
              source: agmarknetResult.source,
              recordsCount: agmarknetResult.records.length,
            }
          : null,
      });
    } catch (err) {
      const rawErrMsg = err instanceof Error ? err.message : 'Gemini request failed.';
      const safeErrMsg = rawErrMsg.replace(/AIza[0-9A-Za-z_-]{20,}/g, '[REDACTED]');
      console.error('FasalDeal /api/chat error:', safeErrMsg);
      res.status(502).json({
        error: `AI service error: ${safeErrMsg}`,
      });
    }
  });

  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`FasalDeal server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
