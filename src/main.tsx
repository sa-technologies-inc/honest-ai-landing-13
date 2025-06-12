
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// Ensure React mounts immediately and Helmet takes control of meta tags
createRoot(document.getElementById("root")!).render(<App />);
