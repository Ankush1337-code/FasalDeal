/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { LanguageToolbar } from './components/layout/LanguageToolbar';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { Footer } from './components/layout/Footer';
import { FasalDealChatbot } from './components/chatbot/FasalDealChatbot';
import { BuyerFarmerChatsModal } from './components/chat/BuyerFarmerChatsModal';
import { FirebaseErrorBoundary } from './components/common/FirebaseErrorBoundary';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { FarmerDashboard } from './pages/FarmerDashboard';
import { BuyerDashboard } from './pages/BuyerDashboard';
import { TransportDashboard } from './pages/TransportDashboard';
import { MarketplacePage } from './pages/MarketplacePage';
import { PriceAgentPage } from './pages/PriceAgentPage';
import { VoiceAssistantPage } from './pages/VoiceAssistantPage';
import { OrderTrackingPage } from './pages/OrderTrackingPage';
import { ConnectionsPage } from './pages/ConnectionsPage';
import { ConnectionRequestsPage } from './pages/ConnectionRequestsPage';

const PageRouter: React.FC = () => {
  const { route } = useApp();

  switch (route) {
    case 'login':
      return <LoginPage />;
    case 'register':
      return <RegisterPage />;
    case 'farmer':
      return <FarmerDashboard />;
    case 'buyer':
      return <BuyerDashboard />;
    case 'transport':
      return <TransportDashboard />;
    case 'marketplace':
      return <MarketplacePage />;
    case 'price-agent':
      return <PriceAgentPage />;
    case 'voice':
      return <VoiceAssistantPage />;
    case 'orders':
      return <OrderTrackingPage />;
    case 'connections':
      return <ConnectionsPage />;
    case 'connection-requests':
      return <ConnectionRequestsPage />;
    case 'landing':
    default:
      return <LandingPage />;
  }
};

export default function App() {
  return (
    <FirebaseErrorBoundary>
      <AppProvider>
        <div className="flex min-h-screen flex-col bg-[#080A09] text-[#F4F7F5]">
          <Navbar />
          <LanguageToolbar />
          <main className="flex-1">
            <PageRouter />
          </main>
          <Footer />
          <MobileBottomNav />
          <BuyerFarmerChatsModal />
          <FasalDealChatbot />
        </div>
      </AppProvider>
    </FirebaseErrorBoundary>
  );
}
