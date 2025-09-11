import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { X, Cookie } from 'lucide-react';

interface CookieConsentProps {
  onAccept: () => void;
  onReject: () => void;
}

export function CookieConsent({ onAccept, onReject }: CookieConsentProps) {
  const [isVisible, setIsVisible] = useState(true); // FORCE VISIBLE FOR DEBUGGING

  useEffect(() => {
    // Check if user has already made a choice
    try {
      const consent = window.localStorage?.getItem('cookie-consent');
      if (!consent) {
        setIsVisible(true);
      }
    } catch {
      // If localStorage access fails, show banner
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem('cookie-consent', 'accepted');
    } catch {
      // Ignore localStorage errors
    }
    setIsVisible(false);
    onAccept();
  };

  const handleReject = () => {
    try {
      localStorage.setItem('cookie-consent', 'rejected');
    } catch {
      // Ignore localStorage errors
    }
    setIsVisible(false);
    onReject();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[10000] bg-card border-t border-border shadow-2xl" data-testid="cookie-consent-banner">
      <div className="max-w-7xl mx-auto p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex items-center gap-3 flex-1">
            <Cookie className="h-6 w-6 text-primary flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-card-foreground mb-1" data-testid="text-cookie-title">
                We use cookies
              </h3>
              <p className="text-sm text-muted-foreground" data-testid="text-cookie-description">
                We use analytics cookies to understand how you use our website and improve your experience. 
                You can choose to accept or reject analytics tracking.
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={handleReject}
              data-testid="button-reject-cookies"
            >
              Reject
            </Button>
            <Button
              size="sm"
              onClick={handleAccept}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-testid="button-accept-cookies"
            >
              Accept All
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}