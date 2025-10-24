import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import NavBar from './components/NavBar/NavBar';
import Home from './pages/Home/Home';
import AUTH from './components/Auth/Auth';
import SingleProduct from './components/single product/SingleProduct'
import Shop from './pages/Shop/Shop';
import Collection from './pages/Collection/Collection';

function App() {
  return (
     <Router>
        <NavBar />
        <Routes>
          <Route path="*" element={<h1>Not Found</h1>} />
          <Route path="/auth" element={<AUTH />} />
          <Route path="/" element={<Home/>} />
          <Route path="/product/:id" element={<SingleProduct />} />
          <Route path='/shop' element={<Shop/>}/>
<Route path="/collection/:gender?" element={<Collection />} />
        </Routes>
      </Router>
  );
}

export default App;
