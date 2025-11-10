// src/App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navebar.jsx";
import Menu from "./pages/Menu.jsx";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/menu" element={<Menu addToCart={addToCart} />} />
        {/* Add Cart and Orders routes later */}
      </Routes>
    </Router>
  );
}

export default App;
