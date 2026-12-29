# Viva Notes

## Application flow
`main.jsx` wraps the app in **BrowserRouter** (routing) and **CartProvider** (shared cart). `App.jsx` shows the Navbar, a `Routes` block that picks the page from the URL, and the Footer. Pages fetch data with `useEffect` + `fetch`, and components show it with props.

## React
- **React**: JavaScript library for building UIs from components.
- **Component**: a function that returns JSX (a piece of UI), like `ProductCard`.
- **Props**: data passed from parent to child, e.g. `<ProductCard product={product} />`. Read-only.
- **State**: data a component remembers; changing it re-renders the component.
- **JSX**: HTML-like syntax inside JavaScript.
- **Functional component**: a plain function component; we use hooks instead of classes.

## Hooks
- **useState**: stores a value and a setter: `const [search, setSearch] = useState("")`.
- **useEffect**: runs code after render, e.g. fetching. The dependency array decides when it re-runs (`[]` = once; `[category]` = when category changes).
- **useContext**: reads shared data from a Context without passing props down.
- **Why hooks?** They let functions use state and lifecycle features.
- **Custom hook**: `useLocalStorage` reuses "state + localStorage" logic.

## API
- **API**: a way for programs to talk to each other.
- **fetch()**: browser function to request data from a URL; returns a Promise.
- **async/await**: easier way to write Promise code; `await` waits for the result.
- **JSON**: text format for data, like `{ "id": 1 }`.
- **GET request**: asks the server for data without changing it.
- **Fetching products**: `Home` calls `fetch(".../products")` in `useEffect`, sets `loading`, `error` and `products` state.

## Routing
- **React Router**: changes pages without reloading the browser.
- **BrowserRouter**: enables routing using the browser's URL.
- **useParams**: reads URL values, e.g. `id` from `/product/:id`.
- **Dynamic route**: a route with a variable part like `:id`.
- **Link vs `<a>`**: `Link` avoids a full page reload.

## Cart
- **Why Context API?** Navbar, cards, details and cart all need the same cart; context avoids passing props through many layers.
- **Add to Cart**: if the product exists, `map()` increases its quantity; otherwise it is added with quantity 1.
- **Quantity update**: `map()` changes one item; on decrease, `filter()` removes items at 0.
- **Total**: `reduce()` adds `price × quantity` for each item.
- **Live badge**: `cartCount` is `reduce()` of quantities in context; Navbar reads it, so it updates instantly.
- **localStorage**: stores text in the browser. We use `JSON.stringify()` to save and `JSON.parse()` to load, and ignore broken data.
- **Why not save the cart in the API?** Fake Store API only pretends to save changes.

## JavaScript
- **map()**: makes a new array by transforming each item (products to cards).
- **filter()**: keeps items that pass a test (search, remove item).
- **reduce()**: combines an array into one value (totals).
- **Destructuring**: `const { id, title } = product`.
- **Arrow function**: `(a) => a * 2`.
- **Why `key`?** Helps React track list items efficiently.
- **Why not sort the original array?** It would mutate state; we sort the new array from `filter()`.

## Folder structure
`components` = reusable pieces; `pages` = one per route; `context` = shared cart; `hooks` = custom hook; `index.css` = all styles.
