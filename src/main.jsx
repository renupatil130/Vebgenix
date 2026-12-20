import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/ibm-plex-mono/latin-400.css';
import './index.css';
import App from './App.jsx';
import './studio.css';
import { restoreTheme } from './theme';
import { initAnalytics } from './analytics';

restoreTheme();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
initAnalytics();
