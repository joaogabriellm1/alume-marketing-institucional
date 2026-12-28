import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import { fileURLToPath } from 'node:url';

export default defineConfig({
    site: 'https://alumemarketing.criativiarte.com.br',
    integrations: [
        sitemap(),
        icon({ iconDir: fileURLToPath(new URL('./src/icons/', import.meta.url)) }),
    ],
    output: 'static',
    experimental: {
        fonts: [
            {
                provider: 'local',
                name: 'DIN 2014',
                cssVariable: '--font-din-body',
                variants: [
                    {
                        src: ['./public/fonts/din-2014-regular.woff2'],
                        // The demo replaces other ASCII characters with restriction glyphs.
                        unicodeRange: [
                            'U+0020',
                            'U+002C',
                            'U+002E',
                            'U+0030-0033',
                            'U+0035-003B',
                            'U+003F',
                            'U+0041-005A',
                            'U+0061-007A',
                        ],
                        weight: 400,
                        style: 'normal',
                        display: 'swap',
                    },
                ],
                fallbacks: [],
            },
            {
                provider: 'local',
                name: 'Atkinson Hyperlegible',
                cssVariable: '--font-atkinson-body',
                variants: [
                    {
                        src: ['./src/assets/fonts/atkinson-hyperlegible-regular.woff2'],
                        weight: 400,
                        style: 'normal',
                        display: 'swap',
                    },
                    {
                        src: ['./src/assets/fonts/atkinson-hyperlegible-bold.woff2'],
                        weight: 700,
                        style: 'normal',
                        display: 'swap',
                    },
                ],
                fallbacks: ['sans-serif'],
            },
            {
                provider: 'local',
                name: 'JetBrains Mono',
                cssVariable: '--font-jetbrains-mono',
                variants: [
                    {
                        src: ['./src/assets/fonts/jetbrains-mono.woff2'],
                        weight: '100 800',
                        style: 'normal',
                        display: 'swap',
                    },
                ],
                fallbacks: ['monospace'],
            },
            {
                provider: 'local',
                name: 'Tandelle',
                cssVariable: '--font-display',
                variants: [
                    {
                        src: ['./src/assets/fonts/tandelle-regular.woff2'],
                        weight: 400,
                        style: 'normal',
                        display: 'swap',
                    },
                ],
                fallbacks: ['Impact', 'Arial', 'Segoe UI Symbol', 'sans-serif'],
            },
        ],
    },
    prefetch: {
        prefetchAll: false,
    },
    vite: {
        plugins: [tailwindcss()],
    },
});
