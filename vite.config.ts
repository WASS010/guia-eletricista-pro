import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {defineConfig} from 'vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Ensures the <link rel="preload" as="image"> in dist/index.html matches the exact
      // Vite-hashed asset URLs used by Hero <img srcSet>, avoiding double downloads.
      {
        name: 'sync-hero-preload-urls',
        apply: 'build',
        transformIndexHtml: {
          order: 'post',
          handler(html: string, ctx) {
            const bundle = ctx.bundle;
            if (!bundle) return html;
            const keys = Object.keys(bundle);
            const mobileAsset = keys.find(
              (k) => k.startsWith('assets/guia_eletricista_pro-480-') && k.endsWith('.webp')
            );
            const desktopAsset = keys.find(
              (k) =>
                k.startsWith('assets/guia_eletricista_pro-') &&
                !k.startsWith('assets/guia_eletricista_pro-480-') &&
                k.endsWith('.webp')
            );
            let out = html;
            if (mobileAsset) {
              out = out.replaceAll('/src/assets/images/guia_eletricista_pro-480.webp', `/${mobileAsset}`);
            }
            if (desktopAsset) {
              out = out.replaceAll('/src/assets/images/guia_eletricista_pro.webp', `/${desktopAsset}`);
            }
            return out;
          },
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." still resolve in production builds on Vercel.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      cssMinify: true,
      target: 'es2020',
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'react-vendor',
                test: /node_modules[\\/]react/,
              },
            ],
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': rootDir,
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
