import './App.css'; 
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import MpesaPayment from './components/MpesaPayment';
import SignUp from './components/SignUp';
import SignIn from './components/SignIn';
import AddProducts from './components/AddProducts';
import GetProducts from './components/GetProducts';

function App() {
  return (
    <Router>
      <div className="App">

        {/* ONE NAVBAR ONLY */}
        <nav className="App-header navbar-container">
          
          {/* LEFT SIDE - LOGO */}
          <h1 className="logo text-danger" >WILLIES OIL PRODUCTS</h1>

          {/* LINKS ON SAME LINE */}
          <div className="links">
            <Link className='btn btn-success text-black m-2' to='/signup'>Signup</Link>
            <Link className='btn btn-success text-black m-2' to='/signin'>Sign in</Link>
            <Link className='btn btn-success text-black m-2' to='/addproducts'>Add Products</Link>
            <Link className='btn btn-success text-black m-2' to='/getproducts'>Products</Link>
          </div>

        </nav>

        {/* ROUTES */}
        <Routes>
          <Route path='/mpesa' element={<MpesaPayment/>}/>
          <Route path='/signup' element={<SignUp/>}/>
          <Route path='/signin' element={<SignIn/>}/>
          <Route path='/addproducts' element={<AddProducts/>}/>
          <Route path='/getproducts' element={<GetProducts/>}/>
        </Routes>

      </div>
    </Router>
  );
}

export default App;