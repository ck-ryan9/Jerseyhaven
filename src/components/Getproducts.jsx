import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Loader from './Loader';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';
import Carousel from './Carousel';

const Getproducts = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const img_url = "https://mutukuryan.alwaysdata.net/static/images/";

    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get("https://mutukuryan.alwaysdata.net/api/get_products.php");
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

  return (
    <div className='row'>
      <h1 className="text-danger bg-black fst-italic">"Luxury is the ease of a t-shirt in a very expensive dress." — Karl Lagerfeld</h1>
      {loading && <Loader />}
      <h4 className="text-danger">{error}</h4>

      {products.map((product) => (
        <div key={product.id} className="col-md-3 justify-content-center mb-3">
          <div className="card shadow">
            <img
              src={img_url + product.product_photo}
              alt="Product Name"
              className='product_img mt-3' />
            <div className="card-body">
              <h5 className="text-success">{product.product_name}</h5>
              <p className="text-dark">{product.product_description.slice(0, 70)}...</p>
              <h4 className="text-warning">Ksh {product.product_cost}</h4>
              <button 
                className="btn btn-outline-info" 
                onClick={() => navigate("/makepayment", { state: { product } })}>
                Place Order
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Getproducts;