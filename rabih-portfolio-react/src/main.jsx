import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { LenisProvider } from './contexts/LenisContext';
import { LanguageProvider } from './contexts/LanguageContext';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Use React Router v7 behaviour now: removes the two console warnings. */}
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <LenisProvider>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </LenisProvider>
    </BrowserRouter>
  </React.StrictMode>
);