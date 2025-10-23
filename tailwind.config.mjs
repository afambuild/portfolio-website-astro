/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	darkMode: 'class',
    theme: {
		extend: {
            color: {
                dark: {
                    bg: '#1a1a1a',
                    surface: '#2d2d2d',
                    text: '#e0e0e0',
                    'text-muted': '#a0a0a0'
                },
                accent: {
                    gold: '#f4d03f',
                    'gold-light': '#f9e79f'
                }
            },
            fontFamily: {
                sans: [
                    '-apple-system',
                    'BlinkMacSystemFont',
                    'Segoe UI',
                    'Roboto',
                    'sans-serif'
                ]
            }
        }
	},
	plugins: [],
}
