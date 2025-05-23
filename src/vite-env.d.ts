
/// <reference types="vite/client" />

interface Window {
  $zoho: {
    salesiq: {
      ready: Function;
      [key: string]: any;
    };
    [key: string]: any;
  };
}
