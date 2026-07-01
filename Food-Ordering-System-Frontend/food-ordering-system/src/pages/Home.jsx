import { useEffect, useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Home() {
  const [restaurants, setRestaurants] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/restaurants/all").then((res) => setRestaurants(res.data));
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <h2 className="text-3xl font-bold p-6">Popular Restaurants</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6">
        {restaurants
          .filter((r) => r.active)
          .map((r) => (
            <div
              key={r.restaurantId}
              className="bg-white rounded-xl shadow-lg p-4 hover:scale-105 transition cursor-pointer"
            >
              <img
                src={r.imageUrl}
                className="w-full h-48 object-cover rounded-lg"
              />

              <h3 className="text-xl font-bold mt-3">{r.name}</h3>
              <p className="text-gray-500">{r.location}</p>

              <button
                className="bg-orange-500 text-white px-4 py-2 rounded mt-3 cursor-pointer"
                onClick={() => navigate(`/foods/${r.restaurantId}`)}
              >
                View Foods
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}
