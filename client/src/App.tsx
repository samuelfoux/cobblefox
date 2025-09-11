import { Switch, Route, useLocation } from "wouter";
import { useEffect, useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
// Temporarily removed analytics imports to fix banner
// import { initGA } from "./lib/analytics";
// import { useAnalytics } from "./hooks/use-analytics";
import { CookieConsent } from "@/components/ui/cookie-consent";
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
  // useAnalytics(); // Temporarily disabled
  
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
    console.log('Cookies accepted - Analytics will be enabled once imports are fixed');
    setAnalyticsInitialized(true);
  };

  const handleCookieReject = () => {
    // Don't initialize analytics if user rejects cookies
    console.log('Analytics tracking disabled by user choice');
  };

  // Check if user has previously accepted cookies
  useEffect(() => {
    try {
      const consent = localStorage.getItem('cookie-consent');
      if (consent === 'accepted' && !analyticsInitialized) {
        console.log('Previously accepted cookies - Analytics will be enabled once imports are fixed');
        setAnalyticsInitialized(true);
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
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
