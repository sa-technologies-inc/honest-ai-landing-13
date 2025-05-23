
import { useEffect } from 'react';

const ZohoChat = () => {
  useEffect(() => {
    // Function to initialize and show the Zoho chat widget
    const initializeZohoChat = () => {
      if (window.$zoho && window.$zoho.salesiq) {
        try {
          // Try multiple times to ensure the chat widget is visible
          const attemptShowWidget = () => {
            if (window.$zoho?.salesiq?.floatbutton) {
              window.$zoho.salesiq.floatbutton.visible('show');
              console.log('ZohoChat: Shown chat widget via floatbutton API');
            } else {
              console.log('ZohoChat: floatbutton not available yet');
            }
          };

          // Try immediately
          attemptShowWidget();
          
          // Try again after different intervals to ensure it shows
          setTimeout(attemptShowWidget, 1000);
          setTimeout(attemptShowWidget, 3000);
          setTimeout(attemptShowWidget, 5000);
          
          // Also try the ready function if available
          if (window.$zoho.salesiq.ready) {
            window.$zoho.salesiq.ready = function() {
              window.$zoho.salesiq.floatbutton.visible('show');
              console.log('ZohoChat: Shown chat widget via ready function');
            };
          }
          
        } catch (error) {
          console.error('Error initializing Zoho chat:', error);
        }
      } else {
        console.warn('ZohoChat: $zoho.salesiq not available');
        
        // Try again later if Zoho hasn't loaded yet
        setTimeout(initializeZohoChat, 2000);
      }
    };

    // Start the initialization process
    initializeZohoChat();
    
    // Just to be safe, try again after the page is fully loaded
    window.addEventListener('load', initializeZohoChat);
    
    return () => {
      window.removeEventListener('load', initializeZohoChat);
    };
  }, []);

  return null; // This component doesn't render anything
};

export default ZohoChat;
