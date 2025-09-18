import { Switch, Route, useLocation } from "wouter";
import { useEffect, useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { initGA, disableGA } from "./lib/analytics";
import { useAnalytics } from "./hooks/use-analytics";
import { CookieConsent } from "@/components/ui/cookie-consent";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import Home from "@/pages/home";
import About from "@/pages/about";
import Services from "@/pages/services";
import Work from "@/pages/work";
import Contact from "@/pages/contact";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import NotFound from "@/pages/not-found";

function ScrollToTop() {
  const [location] = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  
  return null;
}

function Router() {
  // Track page views when routes change (Google Analytics integration)
  useAnalytics();
  
  return (
    <div className="min-h-screen flex flex-col relative">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/services" component={Services} />
          <Route path="/work" component={Work} />
          <Route path="/contact" component={Contact} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  const [analyticsInitialized, setAnalyticsInitialized] = useState(false);

  const handleCookieAccept = () => {
    // Initialize Google Analytics when user accepts cookies
    if (!analyticsInitialized && import.meta.env.VITE_GA_MEASUREMENT_ID) {
      initGA();
      setAnalyticsInitialized(true);
    }
  };

  const handleCookieReject = () => {
    // Disable analytics when user rejects cookies
    disableGA();
    console.log('Analytics tracking disabled by user choice');
  };

  // Check if user has previously accepted cookies
  useEffect(() => {
    try {
      const consent = localStorage.getItem('cookie-consent');
      if (consent === 'accepted' && !analyticsInitialized) {
        if (import.meta.env.VITE_GA_MEASUREMENT_ID) {
          initGA();
          setAnalyticsInitialized(true);
        } else {
          console.warn('Missing required Google Analytics key: VITE_GA_MEASUREMENT_ID');
        }
      }
    } catch {
      // If localStorage access fails, don't initialize analytics
    }
  }, [analyticsInitialized]);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
        <CookieConsent 
          onAccept={handleCookieAccept}
          onReject={handleCookieReject}
        />
        <WhatsAppButton 
          phoneNumber="+447814607361" 
          message="Hi! I'm interested in Cobblefox marketing services."
        />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
