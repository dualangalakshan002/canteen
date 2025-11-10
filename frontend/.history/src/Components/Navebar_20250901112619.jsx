// src/components/Navbar.js
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="p-4 bg-blue-700 text-white flex justify-between items-center shadow">
      <h1 className="text-2xl font-bold">UniCanteen</h1>
      <div className="space-x-6">
        <Link className="hover:text-yellow-300" to="/">Home</Link>
        <Link className="hover:text-yellow-300" to="/menu">Menu</Link>
        <Link className="hover:text-yellow-300" to="/cart">Cart</Link>
        <Link className="hover:text-yellow-300" to="/orders">Orders</Link>
      </div>
    </nav>
  );
}
