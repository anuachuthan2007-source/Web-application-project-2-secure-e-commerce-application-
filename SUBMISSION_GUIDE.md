# Submission Guide

## 1. Run locally (VS Code)
1. Install Node.js (LTS) from nodejs.org and VS Code.
2. Unzip the project, open the folder in VS Code (File → Open Folder).
3. Open the terminal (Ctrl + `) and run `npm install`, then `npm run dev`.

## 2. GitHub
1. On github.com click **New repository**, name it `ecommerce-storefront`, Public, no README.
2. In the project terminal:
```
git init
git add .
git commit -m "Initial React project setup"
git branch -M main
git remote add origin https://github.com/pooja2007m21-creator/ecommerce-storefront.git
git push -u origin main
```
`.gitignore` already excludes `node_modules` and `dist`.

## 3. Making 12+ meaningful commits
Don't commit everything at once. Build in stages and commit after each. Suggested order, with one command each time (`git add . && git commit -m "..."`):
1. Initial React project setup
2. Created navbar component
3. Added product listing layout
4. Integrated Fake Store API
5. Added loading and error states
6. Added React Router
7. Implemented product details page
8. Created cart context
9. Implemented add to cart
10. Added quantity management
11. Implemented cart persistence
12. Added search and category filters
13. Added product sorting
14. Added wishlist, dark mode and checkout form
15. Improved responsive design
16. Updated project documentation

Tip: copy files in stages (for example, only `Navbar.jsx` first), commit, then add the next. Then run `git push` at the end.

## 4. Deploy on Vercel
1. Sign in at vercel.com with GitHub.
2. **Add New → Project**, import `ecommerce-storefront`.
3. Framework: Vite (auto-detected). Click **Deploy**.
4. Copy the live URL. `vercel.json` makes page refresh work on `/cart` and `/product/1`.

**Netlify alternative:** Add new site → Import from GitHub, build command `npm run build`, publish directory `dist`. (`public/_redirects` handles routing.)

## 5. Test the live site
Open the URL on your phone and laptop. Refresh on `/cart` to confirm no 404.

## 6. Testing checklist
**Listing:** products load; images, titles, prices, ratings show; spinner shows; turn off internet then reload to see the error and Retry.
**Details:** correct product opens; description, category, rating show; Add to Cart works; `/product/abc` shows invalid ID; `/product/999` shows not found.
**Search/filter:** search works (any case); category works; sort works; all three together; no-results message.
**Cart:** add; add same product twice (quantity 2, one row); +, −, Remove; − at 1 removes item; item and grand totals correct; navbar badge updates; empty message; refresh keeps cart.
**Routing:** `/`, `/product/1`, `/cart`, `/checkout`, `/wishlist`, `/xyz` (404); no full page reload when clicking links.
**Responsive:** check 400px, 800px, 1200px widths (browser DevTools → device toolbar).
**Extras:** wishlist persists; dark mode persists; checkout shows errors for bad email/phone.
