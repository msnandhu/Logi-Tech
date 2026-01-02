/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0a192f', // Deep Navy
                    light: '#112240',
                },
                accent: {
                    DEFAULT: '#64ffda', // Bright Green
                    dark: '#45c4a0',
                },
                slate: {
                    light: '#ccd6f6',
                    DEFAULT: '#8892b0',
                    dark: '#495670'
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Roboto', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
