import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    define: {
      'process.env.CAKTO_CHECKOUT_URL': JSON.stringify(process.env.CAKTO_CHECKOUT_URL || process.env.VITE_CAKTO_CHECKOUT_URL || process.env.VITE_CHECKOUT_URL || "https://pay.cakto.com.br/pm8j3dv_977099"),
      'process.env.VITE_CAKTO_CHECKOUT_URL': JSON.stringify(process.env.CAKTO_CHECKOUT_URL || process.env.VITE_CAKTO_CHECKOUT_URL || process.env.VITE_CHECKOUT_URL || "https://pay.cakto.com.br/pm8j3dv_977099"),
      'process.env.VITE_CHECKOUT_URL': JSON.stringify(process.env.CAKTO_CHECKOUT_URL || process.env.VITE_CAKTO_CHECKOUT_URL || process.env.VITE_CHECKOUT_URL || "https://pay.cakto.com.br/pm8j3dv_977099"),
      'process.env.CAKTO_CLIENT_ID': JSON.stringify(process.env.CAKTO_CLIENT_ID || process.env.VITE_CAKTO_CLIENT_ID || "Ze8OMapOc70fyH4TZahdnArNmeb9smkmf9zwmp40"),
      'process.env.VITE_CAKTO_CLIENT_ID': JSON.stringify(process.env.CAKTO_CLIENT_ID || process.env.VITE_CAKTO_CLIENT_ID || "Ze8OMapOc70fyH4TZahdnArNmeb9smkmf9zwmp40"),
      'process.env.CAKTO_PRIVATE_KEY': JSON.stringify(process.env.CAKTO_PRIVATE_KEY || "uodT4q7XEfMnZJH5O01keilaCCWczeqqsK0nfXFtDNYvWGp3lMMpIz0GjtL1ZjExpIUHNQGM5XfVS4OHx2mNLG8ocB51TU8Y5dWz1FqpNA4p23ExuSAaGpRDw8zsDiOX"),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
      proxy: {
        '/api': {
          target: 'http://localhost:3000',
          changeOrigin: true,
        },
      },
    },
  };
});
