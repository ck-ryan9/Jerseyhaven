import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Signup from './components/Signup';
import Signin from './components/Signin';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Addproducts from './components/Addproducts';
import Getproducts from './components/Getproducts';
import Aboutus from './components/Aboutus';
import Makepayment from './components/Makepayment';
import Notfound from './components/Notfound';
import Footer from './components/Footer';
import Loader from './components/Loader';
import Carousel from './components/Carousel';
import Navbar from './components/Navbar';
import Cart from './components/Cart';
import Kitchen from './components/Kitchen';
import Bedroom from './components/Bedroom';
import Outdoor from './components/Outdoor';
import Livingroom from './components/Livingroom';
import Diningroom from './components/Diningroom';
import Admin from './components/Admin';

function App() {

  // Load cart from localStorage on startup
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  return (
    <Router>
      <Navbar cart={cart} />
      <Carousel />

      <div className="App">
        <header className="App-header">
          <h2 className='fst-italic'> </h2>
        </header>

        <Routes>
          <Route path='/' element={<Getproducts cart={cart} setCart={setCart} />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/signin' element={<Signin  />} />
          <Route path='/addproducts' element={<Addproducts />} />
          <Route path='/makepayment' element={<Makepayment />} />
          <Route path='/about' element={<Aboutus />} />
          <Route path='/cart' element={<Cart  cart={cart} setCart={setCart} />} />
          <Route path='/kitchen' element={<Kitchen cart={cart} setCart={setCart}  />} />
          <Route path='/bedroom' element={<Bedroom cart={cart} setCart={setCart} />} />
          <Route path='/Outdoor' element={<Outdoor cart={cart} setCart={setCart} />} />
          <Route path='/livingroom' element={<Livingroom cart={cart} setCart={setCart} />} />
          <Route path='/Diningroom' element={<Diningroom cart={cart} setCart={setCart} />} />
          <Route path='/admin' element={<Admin />} />
          <Route path='*' element={<Notfound />} />
        </Routes>
      </div>

      <Footer />
    </Router>
  );
}

export default App;