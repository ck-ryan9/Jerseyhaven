import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Loader from './Loader';
import { useNavigate } from 'react-router-dom';

const LivingRoom = ({ cart, setCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const img_url = "https://mutukuryan.alwaysdata.net/static/images/";

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get("https://mutukuryan.alwaysdata.net/api/get_products");
        const filtered = response.data.filter(p => p.category === 'living_rooms');
        setProducts(filtered);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        setError(error.message);
      }
    };
    fetchProducts();
  }, []);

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

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4" style={{fontFamily:'Cormorant Garamond, serif', color:'#3d2008', letterSpacing:'2px'}}>
        Living Room Designs
      </h2>
      <div className="row">
        {loading && <Loader />}
        <h4 className="text-danger">{error}</h4>
        {products.length === 0 && !loading && (
          <p className="text-center text-muted">No living room designs available yet.</p>
        )}
        {products.map((product) => (
          <div key={product.id} className="col-md-3 mb-4">
            <div className="card shadow h-100">
              <img src={img_url + product.product_photo} alt={product.product_name} className="product_img mt-3" />
              <div className="card-body d-flex flex-column">
                <h5 className="text-success">{product.product_name}</h5>
                <p className="text-dark">{product.product_description.slice(0, 70)}...</p>
                <h4 className="text-warning mt-auto">Ksh {Number(product.product_cost).toLocaleString()}</h4>
                <button className="btn btn-outline-info w-100 mb-2"
                  onClick={() => navigate("/makepayment", { state: { product } })}>
                  Place Order
                </button>
                <button className="btn btn-outline-warning w-100"
                  onClick={() => addToCart(product)}>
                  🛒 Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LivingRoom;