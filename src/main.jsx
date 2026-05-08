import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // <-- Router principal
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* BrowserRouter habilita el uso de rutas en toda la aplicación */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);