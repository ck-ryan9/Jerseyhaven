import React, { useState } from 'react'
import Loader from './Loader';
import axios from 'axios';

const Addproducts = () => {

  const [product_name, setProductName] = useState("");
  const [product_description, setProductDescription] = useState("");
  const [product_cost, setProductcost] = useState("");
  const [product_photo, setProductPhoto] = useState("");
  const [category, setCategory] = useState("living_rooms");  // ← new

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const hanndleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true)

    try {
      const formData = new FormData();
      formData.append("product_name", product_name);
      formData.append("product_description", product_description);
      formData.append("product_cost", product_cost);
      formData.append("product_photo", product_photo);
      formData.append("category", category);  // ← new

      const response = await axios.post(
        "https://mutukuryan.alwaysdata.net/api/add_product.php",  // ← updated
        formData
      );

      setLoading(false);
      setSuccess(response.data.message);
      setProductName("");
      setProductDescription("");
      setProductcost("");
      setProductPhoto("");
      setCategory("living_rooms");  // ← reset
      e.target.reset();

    } catch (error) {
      setLoading(false);
      setError(error.message);
    }
  }

  return (
    <div className='row justify-content-center mt-4'>
      <div className="col-md-6 p-4 card shadow">
        <h3 className='text-primary'>Add A Design</h3>

        {loading && <Loader />}
        <h3 className='text-success'>{success}</h3>
        <h4 className='text-danger'>{error}</h4>

        <form onSubmit={hanndleSubmit}>

          <input
            type="text"
            placeholder='Enter The Design Name'
            className='form-control mb-3'
            required
            value={product_name}
            onChange={(e) => setProductName(e.target.value)}
          />

          <input
            type="text"
            placeholder='Enter The Design Description'
            className='form-control mb-3'
            required
            value={product_description}
            onChange={(e) => setProductDescription(e.target.value)}
          />

          <input
            type="number"
            placeholder='Enter The Design Cost'
            className='form-control mb-3'
            required
            value={product_cost}
            onChange={(e) => setProductcost(e.target.value)}
          />

          {/* Category Dropdown ← new */}
          <select
            className='form-select mb-3'
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="living_rooms">Living Rooms</option>
            <option value="bedrooms">Bedrooms</option>
            <option value="kitchen">Kitchen</option>
            <option value="bathrooms">Bathrooms</option>
            <option value="outdoor">Outdoor Spaces</option>
            <option value="home_office">Home Office</option>
            <option value="diningrooms">Dining Rooms</option>
          </select>

          <label className='text-primary'>Design Photo</label>
          <input
            type="file"
            className='form-control mb-3'
            required
            accept='image/*'
            onChange={(e) => setProductPhoto(e.target.files[0])}
          />

          <input
            type="submit"
            value="Add Design"
            className='btn btn-outline-primary w-100'
          />

        </form>
      </div>
    </div>
  )
}

export default Addproducts;