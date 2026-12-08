import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/yeseva-one/latin-400.css';
import '@fontsource-variable/dm-sans';
import '@fontsource/tiro-devanagari-hindi/devanagari-400.css';
import './styles/global.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
