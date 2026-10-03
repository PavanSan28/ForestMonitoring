import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { ForestSystemProvider } from './hooks/useForestSystem';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ForestSystemProvider>
        <App />
      </ForestSystemProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
