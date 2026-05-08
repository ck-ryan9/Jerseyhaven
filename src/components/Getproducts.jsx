import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Loader from './Loader';
import { useNavigate } from 'react-router-dom';

const Getproducts = ({ cart, setCart }) => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [priceFilter, setPriceFilter] = useState("all");
    const [sortOrder, setSortOrder] = useState("none");

    const navigate = useNavigate();
    const img_url = "https://mutukuryan.alwaysdata.net/static/images/";

    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get("https://mutukuryan.alwaysdata.net/api/get_products");
        setProducts(response.data);
        setLoading(false);
      }
      catch(error) {
        setLoading(false);
        setError(error.message);
      }
    }

    useEffect(() => {
      fetchProducts();
    }, [])

    // Add to cart function
   const addToCart = (product) => {
  // Always add as a new separate item with unique key
  const newItem = { 
    ...product, 
    quantity: 1, 
    cartId: Date.now() // unique id for each cart entry
  };
  const updated = [...cart, newItem];
  setCart(updated);
  localStorage.setItem('cart', JSON.stringify(updated));
  alert(`${product.product_name} added to cart!`);
};
    // Filter by search
    let filteredProducts = products.filter(product =>
      product.product_name.toLowerCase().includes(search.toLowerCase()) ||
      product.product_description.toLowerCase().includes(search.toLowerCase())
    );

    // Filter by price range
    if (priceFilter === "under5k") {
      filteredProducts = filteredProducts.filter(p => p.product_cost < 5000);
    } else if (priceFilter === "5k-20k") {
      filteredProducts = filteredProducts.filter(p => p.product_cost >= 5000 && p.product_cost <= 20000);
    } else if (priceFilter === "20k-50k") {
      filteredProducts = filteredProducts.filter(p => p.product_cost >= 20000 && p.product_cost <= 50000);
    } else if (priceFilter === "above50k") {
      filteredProducts = filteredProducts.filter(p => p.product_cost > 50000);
    }

    // Sort by price
    if (sortOrder === "low-high") {
      filteredProducts = [...filteredProducts].sort((a, b) => a.product_cost - b.product_cost);
    } else if (sortOrder === "high-low") {
      filteredProducts = [...filteredProducts].sort((a, b) => b.product_cost - a.product_cost);
    }

  return (
    <div className='container-fluid'>

      {/* Search Bar */}
      <div className="search-wrapper">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search designs..."
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch("")}>✕</button>
          )}
        </div>
      </div>

      {/* Price Filter Bar */}
      <div className="filter-wrapper">
        <div className="filter-left">
          <span className="filter-label">Filter by Price:</span>
          <div className="price-btns">
            {[
              { key: "all", label: "All" },
              { key: "under5k", label: "Under 5K" },
              { key: "5k-20k", label: "5K - 20K" },
              { key: "20k-50k", label: "20K - 50K" },
              { key: "above50k", label: "Above 50K" },
            ].map(btn => (
              <button
                key={btn.key}
                className={`price-btn ${priceFilter === btn.key ? 'active' : ''}`}
                onClick={() => setPriceFilter(btn.key)}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-right">
          <span className="filter-label">Sort:</span>
          <select
            className="sort-select"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="none">Default</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className='row p-3'>
        <h1 className="text-danger bg-black fst-italic">
          "Luxury is the ease of a t-shirt in a very expensive dress." — Karl Lagerfeld
        </h1>

        {loading && <Loader />}
        <h4 className="text-danger">{error}</h4>

        {/* Results count */}
        {!loading && (
          <p className="results-count">
            Showing <strong>{filteredProducts.length}</strong> design{filteredProducts.length !== 1 ? 's' : ''}
            {search && ` for "${search}"`}
            {priceFilter !== 'all' && ` · Price filtered`}
          </p>
        )}

        {/* No results message */}
        {filteredProducts.length === 0 && !loading && (
          <div className="no-results">
            <p>No designs found matching your filters.</p>
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={() => {
                setSearch("");
                setPriceFilter("all");
                setSortOrder("none");
              }}>
              Clear All Filters
            </button>
          </div>
        )}

        {/* Products Grid */}
        {filteredProducts.map((product) => (
          <div key={product.id} className="col-md-3 justify-content-center mb-3">
            <div className="card shadow h-100">
              <img
                src={img_url + product.product_photo}
                alt={product.product_name}
                className='product_img mt-3' />
              <div className="card-body d-flex flex-column">
                <span className="product-category-badge">
                  {product.category?.replace(/_/g, ' ')}
                </span>
                <h5 className="text-success">{product.product_name}</h5>
                <p className="text-dark">{product.product_description.slice(0, 70)}...</p>
                <h4 className="text-warning mt-auto">
                  Ksh {Number(product.product_cost).toLocaleString()}
                </h4>
                <button
                  className="btn btn-outline-info w-100 mb-2"
                  onClick={() => navigate("/makepayment", { state: { product } })}>
                  Place Order
                </button>
                <button
                  className="btn btn-outline-warning w-100"
                  onClick={() => addToCart(product)}>
                  🛒 Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}

      </div>
    </div>
  )
}

export default Getproducts;