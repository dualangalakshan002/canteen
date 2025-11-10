// src/pages/Menu.js
import { useState } from "react";

const sampleMenu = [
  { id: 1, name: "Chicken Burger", price: 250 },
  { id: 2, name: "Veg Sandwich", price: 150 },
  { id: 3, name: "Fried Rice", price: 300 },
];

export default function Menu({ addToCart }) {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Canteen Menu</h2>
      <div className="grid grid-cols-3 gap-4">
        {sampleMenu.map(item => (
          <div key={item.id} className="border p-4 rounded-lg shadow">
            <h3 className="font-semibold">{item.name}</h3>
            <p>Rs. {item.price}</p>
            <button 
              onClick={() => addToCart(item)} 
              className="mt-2 bg-green-500 text-white px-3 py-1 rounded">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
