import CartPage from "./Layout/User/CartPage";
import Navbar from "./Layout/User/LandingNav";
import CategoryPage from "./Pages/CategoryPage";
import Home from "./Pages/Home";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import ProductDetailingPage from "./Pages/ProductDetailingPage";
import ProfilePage from "./Pages/ProfilePage";




function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category" element={<CategoryPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/details" element={<ProductDetailingPage />} />
          <Route path="/profile" element={<ProfilePage />} />



        </Routes>
      </Router>

    </>
  );
}

export default App;
