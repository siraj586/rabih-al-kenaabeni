import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { LenisProvider } from './contexts/LenisContext';
import { SeasonProvider } from './contexts/SeasonContext';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <LenisProvider>
        <SeasonProvider>
          <App />
        </SeasonProvider>
      </LenisProvider>
    </BrowserRouter>
  </React.StrictMode>
);