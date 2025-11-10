import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../store/useAuthStore.js";

export default function Navbar() {
  const { logout, authUser } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const success = await logout();
    if (success) navigate("/login"); // redirect to login page
  };

  return (
    <nav className="p-4 bg-blue-700 text-white flex justify-between items-center shadow">
      <h1 className="text-2xl font-bold">UniCanteen</h1>
      <div className="space-x-6">
        <Link className="hover:text-yellow-300" to="/home">Home</Link>
        <Link className="hover:text-yellow-300" to="/menu">Menu</Link>
        <Link className="hover:text-yellow-300" to="/cart">Cart</Link>
        <Link className="hover:text-yellow-300" to="/orders">Orders</Link>
      {authUser && 
        <button onClick={handleLogout} className="hover:text-yellow-300">
          Logout
        </button>
      }
      </div>
    </nav>
  );
}
