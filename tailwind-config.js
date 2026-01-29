/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{vue,js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                'display': ['Playfair Display', 'serif'],
                'mono': ['Space Mono', 'monospace'],
                'sans': ['Work Sans', 'sans-serif'],
            },
            colors: {
                'dark': '#0f172a',
                'darker': '#020617',
                'accent': '#f97316',
                'accent-light': '#fb923c',
            }
        }
    },
    plugins: [],
}