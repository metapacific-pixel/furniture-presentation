# Build

Source: `src/main.jsx` + `src/ui/*` (React, motion, Tailwind 3). Components ported from 21st.dev:
Image Comparison Slider (@wensity), Animated Tabs and Hover Expand (smoothui).

    npm i react@18.3.1 react-dom@18.3.1 motion framer-motion clsx tailwind-merge esbuild tailwindcss@3.4.17
    npx esbuild src/main.jsx --bundle --minify --format=iife --jsx=automatic --define:process.env.NODE_ENV='"production"' --outfile=assets/app.js
    npx tailwindcss -c src/tailwind.config.js -i src/app.css -o assets/app.css --minify

Images: `img/<option>-main.jpg`, `img/<option>-altN.jpg`, `img/before.jpg` (today's photo).
