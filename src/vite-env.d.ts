
/// <reference types="vite/client" />

declare global {
  interface Window {
    dataLayer: any[];
    gtag: (command: 'config' | 'event' | 'js', targetId: string | Date, config?: any) => void;
    $zoho: {
      salesiq: {
        ready: Function;
        [key: string]: any;
      };
      [key: string]: any;
    };
  }
  
  function gtag(command: 'config' | 'event' | 'js', targetId: string | Date, config?: any): void;
}

export {};
