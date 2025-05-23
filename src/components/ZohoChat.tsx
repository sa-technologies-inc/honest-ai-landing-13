
import { useEffect } from 'react';

const ZohoChat = () => {
  useEffect(() => {
    // Ensure Zoho chat is properly initialized
    if (window.$zoho && window.$zoho.salesiq) {
      try {
        // Force widget to show if it's hidden
        setTimeout(() => {
          if (window.$zoho.salesiq?.floatbutton) {
            window.$zoho.salesiq.floatbutton.visible('show');
            console.log('ZohoChat: Attempted to show chat widget');
          }
        }, 2000);
      } catch (error) {
        console.error('Error initializing Zoho chat:', error);
      }
    } else {
      console.warn('ZohoChat: $zoho.salesiq not available');
    }
  }, []);

  return null; // This component doesn't render anything
};

export default ZohoChat;
