import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';

import App from './App';
import { theme } from './theme/theme';
import './index.css';

// 同一份构建产物同时服务根路径 `/` 与 `/photos`（照片静态资源仍位于
// `/photos/...`，可与 `/photos` 页面共存）。访问 `/photos` 或 `/photos/...`
// 时把路由基路径设为 `/photos`，页面内容和根路径完全一致。
const basename =
  window.location.pathname === '/photos' ||
  window.location.pathname.startsWith('/photos/')
    ? '/photos'
    : '/';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter
        basename={basename}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <MotionConfig reducedMotion="user">
            <App />
          </MotionConfig>
        </ThemeProvider>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>,
);
