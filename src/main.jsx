/**
 * Application Entry Point
 * @category: entry-point
 * @purpose: React application bootstrap and root rendering
 * @tags: @entry-point @bootstrap @main
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/custom.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
