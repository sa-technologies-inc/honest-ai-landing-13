
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// Initialize React app immediately - removed delay to prevent interference with Zoho
createRoot(document.getElementById("root")!).render(<App />);
