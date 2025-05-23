
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// Initialize React app with a slight delay to ensure Zoho script has time to load
setTimeout(() => {
  createRoot(document.getElementById("root")!).render(<App />);
}, 100);
