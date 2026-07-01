import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";
import Navbar from "../components/Navbar";

export default function Foods() {
  const [foods, setFoods] = useState([]);
  const { restaurantId } = useParams();

  useEffect(() => {
    api.get("/foods/all").then((res) => {
      const filtered = res.data.filter(
        (f) => f.restaurant.restaurantId == restaurantId,
      );
      setFoods(filtered);
    });
  }, []);

  const addToCart = async (foodId) => {
    await api.post(`/cart/add?userId=1&foodId=${foodId}&quantity=1`);
    alert("Added to cart");
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
        {foods.map((food) => (
          <div key={food.foodId} className="bg-white rounded-xl shadow-lg p-4">
            <img
              src={food.imageUrl}
              className="w-full h-48 object-cover rounded"
            />

            <h3 className="text-xl font-bold mt-2">{food.name}</h3>
            <p>₹{food.price}</p>

            <button
              className="bg-green-500 text-white px-4 py-2 rounded mt-3 cursor-pointer hover:bg-green-600"
              onClick={() => addToCart(food.foodId)}
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
