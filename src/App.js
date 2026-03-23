import './App.css'; 
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';

import MpesaPayment from './components/MpesaPayment';
import SignUp from './components/SignUp';
import SignIn from './components/SignIn';
import AddProducts from './components/AddProducts';
import GetProducts from './components/GetProducts';
import AboutUs from './components/AboutUs';

function App() {
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    // You can handle search submit here if needed
    console.log("Search for:", search);
  };

  return (
    <Router>
      <div className="App">

        {/* NAVBAR */}
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4">
          <div className="container-fluid">

            {/* LOGO */}
            <Link className="navbar-brand fw-bold" to="/">
              WILLIES OIL PRODUCTS
            </Link>

            {/* TOGGLE BUTTON FOR MOBILE */}
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent"
              aria-controls="navbarContent" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>

            {/* LINKS + SEARCH */}
            <div className="collapse navbar-collapse" id="navbarContent">
              <div className="d-flex flex-row align-items-center ms-auto">
                <Link className='btn btn-light text-primary me-2' to='/signup'>Signup</Link>
                <Link className='btn btn-light text-primary me-2' to='/signin'>Sign in</Link>
                <Link className='btn btn-light text-primary me-2' to='/addproducts'>Add Products</Link>
                <Link className='btn btn-light text-primary me-2' to='/getproducts'>Products</Link>
                <Link className='btn btn-light text-primary me-2' to='/about'>About Us</Link>

                {/* SEARCH FORM */}
                <form className="d-flex ms-3" onSubmit={handleSearch}>
                  <input
                    className="form-control me-2"
                    type="search"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  <button className="btn btn-light text-primary" type="submit">Search</button>
                </form>
              </div>
            </div>
          </div>
        </nav>

        {/* ROUTES */}
        <Routes>
          <Route path='/' element={<AboutUs />} /> {/* Home page defaults to About Us */}
          <Route path='/mpesa' element={<MpesaPayment />} />
          <Route path='/signup' element={<SignUp />} />
          <Route path='/signin' element={<SignIn />} />
          <Route path='/addproducts' element={<AddProducts />} />
          <Route path='/getproducts' element={<GetProducts search={search} />} />
          <Route path='/about' element={<AboutUs />} />
        </Routes>

        {/* FOOTER */}
        <footer className="footer mt-5 bg-secondary text-white"> 
          <div className="container">
            <div className="row">

              <div className="col-md-3">
                <h5>About Us</h5>
                <p>Willies Oil Products provides high-quality and affordable oil products to meet your everyday needs.</p>
              </div>

              <div className="col-md-3">
                <h5>Quick Links</h5>
                <ul className="list-unstyled">
                  <li>Home</li>
                  <li>Products</li>
                  <li>Signup</li>
                  <li>Contact</li>
                </ul>
              </div>

              <div className="col-md-3">
                <h5>Contact Us</h5>
                <p>Nairobi, Kenya</p>
                <p>📞 +254 700 000000</p>
                <p>williesoil@gmail.com</p>
              </div>

              <div className="col-md-3">
                <h5>Follow Us</h5>
                <p>Facebook</p>
                <p>Instagram</p>
                <p>Twitter</p>
              </div>

            </div>

            <hr />

            <p className="text-center">© 2026 WILLIES OIL PRODUCTS. All rights reserved.</p>
          </div>
        </footer>

      </div>
    </Router>
  );
}

export default App;