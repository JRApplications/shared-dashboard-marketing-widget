import React from 'react';
import ReactDOM from 'react-dom/client';
import { WixDesignSystemProvider } from '@wix/design-system';
import '@wix/design-system/styles-odeditor.global.css';
import App from './App.tsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <WixDesignSystemProvider>
      <App />
    </WixDesignSystemProvider>
  </React.StrictMode>,
);