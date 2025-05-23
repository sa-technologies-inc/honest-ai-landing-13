
import { useEffect } from 'react';

const ZohoChat = () => {
  useEffect(() => {
    // Add CSS to ensure Zoho widget has proper z-index
    const addZohoStyles = () => {
      const styleElement = document.createElement('style');
      styleElement.textContent = `
        /* Ensure Zoho chat widget appears above all other elements */
        div[id^="zsiq_"], 
        div[id^="zsiqwidget"], 
        div[id^="zsiqbtn"], 
        div[id^="zsiqbox"] {
          z-index: 99999 !important; 
          position: relative;
          visibility: visible !important;
          opacity: 1 !important;
          display: block !important;
        }
      `;
      document.head.appendChild(styleElement);
    };
    
    // Function to initialize and show the Zoho chat widget
    const initializeZohoChat = () => {
      if (window.$zoho && window.$zoho.salesiq) {
        try {
          // Add CSS to fix z-index issues
          addZohoStyles();
          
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
    
    // Re-initialize when path changes to ensure widget stays visible
    // We handle this with componentDidUpdate pattern instead of using useLocation
    
    // Clean up
    return () => {
      window.removeEventListener('load', initializeZohoChat);
    };
  }, []); // No dependencies since we're not using router location anymore

  return null; // This component doesn't render anything
};

export default ZohoChat;
