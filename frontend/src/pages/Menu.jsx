// src/pages/Menu.js
import Navbar from "../Components/Navebar";
const sampleMenu = [
  { id: 1, name: "Chicken Burger", price: 250 },
  { id: 2, name: "Veg Sandwich", price: 150 },
  { id: 3, name: "Fried Rice", price: 300 },
];

export default function Menu({ addToCart }) {
  return (
    <>
      <Navbar />
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-blue-700">Canteen Menu</h2>
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
        {sampleMenu.map(item => (
          <div key={item.id} className="border bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-semibold text-lg">{item.name}</h3>
            <p className="text-gray-600">Rs. {item.price}</p>
            <button 
              onClick={() => addToCart(item)} 
              className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}
