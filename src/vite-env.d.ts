
/// <reference types="vite/client" />

declare global {
  function gtag(command: 'config' | 'event', targetId: string, config?: any): void;
  function gtag(command: 'js', date: Date): void;
}

interface Window {
  dataLayer: any[];
  gtag: typeof gtag;
  $zoho: {
    salesiq: {
      ready: Function;
      [key: string]: any;
    };
    [key: string]: any;
  };
}
