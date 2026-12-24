import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';

/**
 * GitHub Pages 没有服务端路由：把构建出的 index.html 复制到
 * dist/photos/index.html，使 `/photos/` 直接命中站点入口。
 * 配合 src/main.tsx 的动态 basename，`/` 与 `/photos` 呈现同一内容。
 */
function photosSubpath(): Plugin {
  let outDir = '';
  return {
    name: 'photos-subpath',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const targetDir = path.join(outDir, 'photos');
      mkdirSync(targetDir, { recursive: true });
      copyFileSync(path.join(outDir, 'index.html'), path.join(targetDir, 'index.html'));
    },
  };
}

export default defineConfig({
  plugins: [react(), photosSubpath()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 5173,
    open: true,
  },
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-mui': ['@mui/material', '@emotion/react', '@emotion/styled'],
          'vendor-motion': ['framer-motion'],
        },
      },
    },
  },
});
