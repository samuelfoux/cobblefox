// Google Analytics integration from javascript_google_analytics blueprint

// Define the gtag function globally
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

// Initialize Google Analytics
export const initGA = () => {
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;

  if (!measurementId) {
    console.warn('Missing required Google Analytics key: VITE_GA_MEASUREMENT_ID');
    return;
  }

  // Add Google Analytics script to the head
  const script1 = document.createElement('script');
  script1.async = true;
  script1.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script1);

  // Initialize gtag
  const script2 = document.createElement('script');
  script2.textContent = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${measurementId}');
  `;
  document.head.appendChild(script2);
  
  // Track initial page view
  setTimeout(() => {
    trackPageView(window.location.pathname);
  }, 100);
};

// Track page views - useful for single-page applications
export const trackPageView = (url: string) => {
  // Check if user has consented to cookies
  try {
    const consent = localStorage.getItem('cookie-consent');
    if (consent !== 'accepted') return;
  } catch {
    return; // No tracking if localStorage unavailable
  }
  
  if (typeof window === 'undefined' || !window.gtag) return;
  
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (!measurementId) return;
  
  window.gtag('config', measurementId, {
    page_path: url
  });
};

// Track events
export const trackEvent = (
  action: string, 
  category?: string, 
  label?: string, 
  value?: number
) => {
  // Check if user has consented to cookies
  try {
    const consent = localStorage.getItem('cookie-consent');
    if (consent !== 'accepted') return;
  } catch {
    return; // No tracking if localStorage unavailable
  }
  
  if (typeof window === 'undefined' || !window.gtag) return;
  
  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};

// Disable Google Analytics (for when user rejects cookies)
export const disableGA = () => {
  // Remove GA scripts
  const scripts = document.querySelectorAll('script[src*="googletagmanager.com"]');
  scripts.forEach(script => script.remove());
  
  // Clear GA globals
  if (typeof window !== 'undefined') {
    delete (window as any).gtag;
    delete (window as any).dataLayer;
  }
};