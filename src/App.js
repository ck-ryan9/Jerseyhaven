import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Signup from './components/Signup';
import Signin from './components/Signin';
import 'bootstrap/dist/css/bootstrap.min.css';
import Addproducts from './components/Addproducts';
import Getproducts from './components/Getproducts';
import Aboutus from './components/Aboutus';
import Makepayment from './components/Makepayment';
import Notfound from './components/Notfound';
import Footer from './components/Footer';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Loader from './components/Loader';
import Carousel from './components/Carousel';
import Navbar from './components/Navbar';
import Kitchen from './components/Kitchen';
import Livingroom from './components/Livingroom';
import Bedroom from './components/Bedroom';
import Diningroom from './components/Diningroom';
import Outdoor from './components/Outdoor';


function App() {
  return (
   <Router>
    <Navbar />
    <Carousel />

     <div className="App">
      <header className="App-header">
      <h2 className='fst-italic'> </h2>
      </header>
      <Routes>
        <Route path='/' element={<Getproducts />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/signin' element={<Signin />} />
        <Route path='/addproducts' element={<Addproducts />} />
        <Route path='/kitchen' element={<Kitchen />} />
        <Route path='/livingroom' element={<Livingroom />} />
        <Route path='/bedroom' element={<Bedroom />} />
        <Route path='/diningroom' element={<Diningroom />} />
        <Route path='/outdoor' element={<Outdoor />} />
        <Route path='/makepayment' element={<Makepayment />} />
        <Route path='/about' element={<Aboutus />} />
        <Route path='*' element={<Notfound />} />

      </Routes>
      <Footer />
    </div>
   </Router>
  );
}

export default App;
