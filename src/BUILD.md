# Build

Sources: `src/main.jsx` (app), `src/data.jsx` (texts, images, machines), `src/ui/*` (21st.dev components ported).

```
cd /tmp/fp-build   # node_modules: react react-dom motion framer-motion clsx tailwind-merge tailwindcss@3 esbuild
NODE_PATH=/tmp/fp-build/node_modules npx esbuild $R/src/main.jsx --bundle --minify --format=iife --jsx=automatic --loader:.jsx=jsx --define:process.env.NODE_ENV='"production"' --outfile=$R/assets/app.js
npx tailwindcss -c tw.config.js -i $R/src/app.css -o $R/assets/app.css --minify   # tw.config.js = src/tailwind.config.js with an absolute content path
```

To add the treatment room renders: put them in `img/rooms/` (room1-before.jpg, room1-after.jpg, room2-..., room3-after1/after2, room4-...), 1600x900, then remove `pending: true` for that room in `src/data.jsx`.
