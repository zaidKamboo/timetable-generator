/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    darkMode: "class", // Enable dark mode support
    theme: {
        extend: {
            screens: {
                "sm-0": "0px", // Custom class for smaller screens
            },
        },
    },
    plugins: [],
};
