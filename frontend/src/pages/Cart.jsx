import Navbar from "../Components/Navebar";

// src/pages/Cart.js
export default function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
    <Navbar/>
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-blue-700">Your Cart</h2>
      {cart.length === 0 ? (
        <p className="text-gray-500">No items in cart.</p>
      ) : (
        <div className="bg-white shadow rounded-xl p-6">
          {cart.map((item, index) => (
            <div key={index} className="flex justify-between items-center border-b py-3">
              <span className="font-medium">{item.name}</span>
              <span className="text-gray-600">Rs. {item.price}</span>
              <button 
                onClick={() => removeFromCart(index)} 
                className="text-red-500 hover:text-red-700">
                Remove
              </button>
            </div>
          ))}
          <h3 className="mt-4 text-xl font-bold">Total: Rs. {total}</h3>
          <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg">
            Checkout
          </button>
        </div>
      )}
    </div>
    </>
  );
}
