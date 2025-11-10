// src/pages/Cart.js
export default function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <div>
          {cart.map((item, index) => (
            <div key={index} className="flex justify-between p-2 border-b">
              <span>{item.name}</span>
              <span>Rs. {item.price}</span>
              <button 
                onClick={() => removeFromCart(index)} 
                className="text-red-500">
                Remove
              </button>
            </div>
          ))}
          <h3 className="mt-4 font-bold">Total: Rs. {total}</h3>
        </div>
      )}
    </div>
  );
}
