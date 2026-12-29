# ShopEase – E-Commerce Storefront

> Discover products. Shop smarter. Live better.

## Description
ShopEase is a React online shopping storefront. Products come from the Fake Store API, and the cart is stored in the browser.

## Objective
Practise React components, props, hooks, Context API, React Router, API fetching and localStorage in one complete project.

## Features
- Product grid with image, title, price and rating (fetched from the API)
- Loading spinner, friendly error message with Retry, and empty states
- Search by title, category filter (categories fetched from the API), price sorting; all work together
- Product details page (`/product/:id`) with invalid-ID and missing-product handling
- Shopping cart: add, increase, decrease, remove, item totals, grand total
- Live cart count badge in the navbar
- Cart saved in localStorage, so it survives refresh
- 404 page
- Bonus: wishlist, dark mode, pagination, custom `useLocalStorage` hook, checkout form with validation, toast messages

## Technology Stack
React 18, Vite, React Router DOM 6, Context API, JavaScript ES6+, plain CSS, Fake Store API, localStorage, Git and GitHub

## API Information
Base URL: `https://fakestoreapi.com` (no API key needed)
- `GET /products`
- `GET /products/:id`
- `GET /products/categories`
- `GET /products/category/:name`

The API does not save carts, so the cart is handled in React (Context API) and localStorage.

## Folder Structure
```
ecommerce-storefront/
├── public/            (_redirects for Netlify)
├── src/
│   ├── components/    Navbar, ProductCard, ProductList, SearchBar, CategoryFilter,
│   │                  SortDropdown, CartItem, Loading, Footer, Toast
│   ├── pages/         Home, ProductDetails, Cart, Checkout, Wishlist, NotFound
│   ├── context/       CartContext.jsx
│   ├── hooks/         useLocalStorage.js
│   ├── App.jsx, main.jsx, index.css
├── index.html, package.json, vercel.json, .gitignore, README.md
```

## Installation
```
npm install
npm run dev
```
Open the local address shown in the terminal (usually http://localhost:5173).

## How to Use
1. Browse products on the home page, or click **Shop Now**.
2. Search, choose a category or sort by price.
3. Click **View Details** for more information.
4. Click **Add to Cart**, then open **Cart** to change quantities.
5. Use **Proceed to Checkout** to try the demo checkout (no real payment).

## Screenshots
_Add your screenshots here._

| Desktop | Mobile |
|---|---|
| ![Desktop](screenshots/desktop.png) | ![Mobile](screenshots/mobile.png) |

## Links
- GitHub Repository: _add link here_
- Live Deployment: _add link here_

## Future Improvements
Real user login, a backend for orders, product reviews, saved addresses, automated tests.

## AI Assistance Acknowledgement
AI tools helped with project ideas, code structure, explanations of React concepts and debugging guidance. I reviewed, tested and customised the code and can explain it myself.
