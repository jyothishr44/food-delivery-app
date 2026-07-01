import { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    api.get("/cart/1").then((res) => setCartItems(res.data));
  }, []);

  const total = cartItems.reduce(
    (sum, item) => sum + item.foodItem.price * item.quantity,
    0,
  );

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="p-6">
        <h2 className="text-3xl font-bold mb-6">Your Cart</h2>

        {cartItems.map((item) => (
          <div
            key={item.cartItemId}
            className="bg-white p-4 rounded shadow mb-4"
          >
            <h3>{item.foodItem.name}</h3>
            <p>Qty: {item.quantity}</p>
            <p>₹{item.foodItem.price}</p>
          </div>
        ))}

        <h2 className="text-2xl font-bold">Total: ₹{total}</h2>
      </div>
    </div>
  );
}
