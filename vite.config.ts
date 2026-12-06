import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pagesで任意のリポジトリ名から相対パス参照可能にする設定
export default defineConfig({
  plugins: [react()],
  base: './',
});
