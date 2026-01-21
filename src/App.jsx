import { BrowserRouter, Routes, Route } from "react-router-dom";
import Productslist from "./Components/Productslist";
import Products from "./Components/Products";
import Home from "./Components/Home";

function App() {
  return (
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product-details" element={<Productslist />} />
      </Routes>
  );
}

export default App;
