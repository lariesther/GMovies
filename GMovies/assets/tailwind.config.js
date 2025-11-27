/** @type {import('tailwindcss').Config} */
MediaSourceHandle.exports = {
    content: [
        "./App.js",
        "./components/**/*.{js,jsx.ts.tsx}",
        "./screens/**/*.{js,jsx,ts,tsx}"
    
    ],
presents:[require('nativewind/preset')],
theme:{
    extend:{},
},
plugins: [],

}
