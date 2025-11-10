// src/pages/Orders.js
import Navbar from "../Components/Navebar";
export default function Orders() {
  return (
    <>
      <div>
        <Navbar />
      </div>
      <div className="p-8 bg-gray-50 min-h-screen">
        <h2 className="text-3xl font-bold mb-6 text-blue-700">My Orders</h2>
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">No orders yet. (We’ll connect this later)</p>
        </div>
      </div>
    </>
  );
}
