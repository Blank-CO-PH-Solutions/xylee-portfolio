# Xylee Balisi · Portfolio (Vite + vanilla JS)

    npm install     # once
    npm run dev     # live preview at http://localhost:5173
    npm run build   # production files go to dist/

Where to change things
- Text, links, skills, projects  -> src/data/site.js   (no HTML needed)
- Colors, fonts, spacing         -> top of src/styles/main.css (:root tokens)
- Page structure / new sections  -> index.html (+ a small render in src/main.js if it repeats)
- Photos                         -> public/images/  (refer to them as /images/name.webp)
- Project screenshots            -> save in public/images/projects/, set `image` in site.js
