import { useState, useEffect } from "react";
import ProductList from "../components/ProductList.jsx";
import SearchBar from "../components/SearchBar.jsx";
import CategoryFilter from "../components/CategoryFilter.jsx";
import SortDropdown from "../components/SortDropdown.jsx";
import Loading from "../components/Loading.jsx";

const API = "https://fakestoreapi.com";
const PER_PAGE = 8;

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const [page, setPage] = useState(1);
  const [retry, setRetry] = useState(0); // changing this number re-runs the fetch

  // Fetch categories once, when the page first loads
  useEffect(() => {
    fetch(`${API}/products/categories`)
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch(() => setCategories([])); // filter just stays on "All" if this fails
  }, []);

  // Fetch products on first load, when category changes, or when Retry is clicked
  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      setError("");
      try {
        const url = category === "all" ? `${API}/products` : `${API}/products/category/${category}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("Server error");
        setProducts(await res.json());
      } catch {
        setError("Sorry, we could not load the products. Please check your internet and try again.");
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, [category, retry]);

  // Search -> then sort a COPY of the array (never change the original)
  const visible = products.filter((p) => p.title.toLowerCase().includes(search.trim().toLowerCase()));
  if (sort === "low") visible.sort((a, b) => a.price - b.price);
  if (sort === "high") visible.sort((a, b) => b.price - a.price);
  // (filter() already returned a new array, so sorting it is safe)

  const totalPages = Math.ceil(visible.length / PER_PAGE);
  const pageItems = visible.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  // Any filter change sends the user back to page 1
  const changeAndReset = (setter) => (value) => { setter(value); setPage(1); };

  const scrollToProducts = () => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <section className="hero">
        <h1>Find Your Perfect Products</h1>
        <p>Discover products. Shop smarter. Live better. Browse electronics, jewellery and fashion in one place.</p>
        <button className="btn btn-accent" onClick={scrollToProducts}>Shop Now</button>
      </section>

      <section id="products">
        <h2>Our Products</h2>
        <div className="toolbar">
          <SearchBar value={search} onChange={changeAndReset(setSearch)} />
          <CategoryFilter categories={categories} selected={category} onChange={changeAndReset(setCategory)} />
          <SortDropdown value={sort} onChange={changeAndReset(setSort)} />
        </div>

        {loading && <Loading text="Loading products..." />}

        {error && (
          <div className="message error-box">
            <p>{error}</p>
            <button className="btn btn-primary" onClick={() => setRetry(retry + 1)}>Retry</button>
          </div>
        )}

        {!loading && !error && <ProductList products={pageItems} />}

        {!loading && !error && totalPages > 1 && (
          <div className="pagination">
            <button className="btn btn-outline" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
            <span>Page {page} of {totalPages}</span>
            <button className="btn btn-outline" disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next</button>
          </div>
        )}
      </section>
    </>
  );
}

export default Home;
