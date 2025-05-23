
/// <reference types="vite/client" />

interface ZohoSalesIQFloatButton {
  visible: (state: 'show' | 'hide') => void;
}

interface ZohoSalesIQ {
  floatbutton?: ZohoSalesIQFloatButton;
  widgetcode?: string;
  values?: Record<string, any>;
  ready?: () => void;
}

interface Window {
  $zoho?: {
    salesiq?: ZohoSalesIQ;
  };
}
