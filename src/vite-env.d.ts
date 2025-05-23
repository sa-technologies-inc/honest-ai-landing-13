
/// <reference types="vite/client" />

interface ZohoSalesIQFloatButton {
  visible: (state: 'show' | 'hide') => void;
}

interface ZohoSalesIQ {
  floatbutton?: ZohoSalesIQFloatButton;
  widgetcode?: string;
  values?: Record<string, any>;
  ready?: () => void;
  chat?: {
    open: () => void;
    close: () => void;
  };
}

interface Window {
  $zoho?: {
    salesiq?: ZohoSalesIQ;
  };
}
