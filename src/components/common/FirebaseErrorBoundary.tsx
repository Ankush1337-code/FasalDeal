import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Button } from './Button';

interface State {
  hasError: boolean;
  message: string;
}

export class FirebaseErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    let display = error.message || 'Unexpected application error.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string; operationType?: string };
      if (parsed && parsed.error) {
        display = parsed.error.includes('permission') || parsed.error.includes('insufficient')
          ? 'Access denied by security rules. Please ensure you are signed in with the authorized account for this conversation.'
          : parsed.error;
      }
    } catch {
      // Plain error message
    }
    return { hasError: true, message: display };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('FasalDeal ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#080A09] px-4 text-[#F4F7F5]">
          <div className="w-full max-w-md rounded-2xl border border-[#EF4444]/35 bg-[#111513] p-6 sm:p-8 text-center space-y-5">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2A1414] text-[#FCA5A5]">
              <AlertTriangle className="h-7 w-7" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <h1 className="font-display text-xl font-bold text-[#F4F7F5]">
                Something went wrong
              </h1>
              <p className="text-sm text-[#A8B6AD] break-words">
                {this.state.message}
              </p>
            </div>
            <Button
              fullWidth
              size="lg"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                window.location.reload();
              }}
            >
              <RotateCcw className="h-5 w-5" aria-hidden="true" />
              <span>Reload FasalDeal</span>
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
