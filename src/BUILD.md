# Build

Sources: `src/main.jsx` (app), `src/data.jsx` (texts, images, machines), `src/ui/*` (21st.dev components ported).

```
cd /tmp/fp-build   # node_modules: react react-dom motion framer-motion clsx tailwind-merge tailwindcss@3 esbuild
NODE_PATH=/tmp/fp-build/node_modules npx esbuild $R/src/main.jsx --bundle --minify --format=iife --jsx=automatic --loader:.jsx=jsx --define:process.env.NODE_ENV='"production"' --outfile=$R/assets/app.js
npx tailwindcss -c tw.config.js -i $R/src/app.css -o $R/assets/app.css --minify   # tw.config.js = src/tailwind.config.js with an absolute content path
```

Room renders live in `img/rooms/` (roomN-before.jpg, roomN-after.jpg, 1600x900, afters captioned "AI render · design proposal"). Add a room by adding an item in `src/data.jsx`. Treatment rooms and cocoons show only the furniture and finishes list; only the entrance has a plan.
