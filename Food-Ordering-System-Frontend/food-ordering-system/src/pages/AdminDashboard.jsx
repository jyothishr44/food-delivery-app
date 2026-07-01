import { useState, useEffect } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
import { Building2, UtensilsCrossed } from "lucide-react";

export default function AdminDashboard() {
  const [restaurant, setRestaurant] = useState({});
  const [food, setFood] = useState({});
  const [restaurants, setRestaurants] = useState([]);
  const [users, setUsers] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    fetchRestaurants();
    fetchUsers();
  }, []);

  const fetchRestaurants = async () => {
    const res = await api.get("/restaurants/all");
    setRestaurants(res.data);
  };

  const fetchUsers = async () => {
    const res = await api.get("/users/all");
    setUsers(res.data);
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  const addRestaurant = async () => {
    await api.post("/restaurants/add", restaurant);
    alert("Restaurant Added Successfully ✅");
    fetchRestaurants();
  };

  const addFood = async () => {
    await api.post(`/foods/add/${food.restaurantId}`, food);
    alert("Food Added Successfully ✅");
  };

  const deactivateRestaurant = async (id) => {
    try {
      await api.put(`/restaurants/deactivate/${id}`);
      alert("Restaurant deactivated successfully");

      setRestaurants((prev) =>
        prev.map((r) => (r.restaurantId === id ? { ...r, active: false } : r)),
      );
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  const activateRestaurant = async (id) => {
    try {
      await api.put(`/restaurants/activate/${id}`);
      alert("Restaurant activated successfully");

      setRestaurants((prev) =>
        prev.map((r) => (r.restaurantId === id ? { ...r, active: true } : r)),
      );
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  const editRestaurant = async (r) => {
    const newName = prompt("Enter new restaurant name", r.name);
    const newLocation = prompt("Enter new location", r.location);
    const newImage = prompt("Enter new image URL", r.imageUrl);

    if (!newName || !newLocation || !newImage) return;

    await api.put(`/restaurants/update/${r.restaurantId}`, {
      name: newName,
      location: newLocation,
      imageUrl: newImage,
    });

    alert("Restaurant Updated ✅");
    fetchRestaurants();
  };

  const deactivateUser = async (id) => {
    await api.put(`/users/deactivate/${id}`);
    alert("User deactivated successfully");

    setUsers((prev) =>
      prev.map((user) =>
        user.userId === id ? { ...user, active: false } : user,
      ),
    );
  };

  const activateUser = async (id) => {
    await api.put(`/users/activate/${id}`);
    alert("User activated successfully");

    setUsers((prev) =>
      prev.map((user) =>
        user.userId === id ? { ...user, active: true } : user,
      ),
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="bg-orange-500 text-white p-5 rounded-xl shadow-md mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-sm mt-1">Manage Restaurants, Food & Users</p>
        </div>

        <button
          onClick={logout}
          className="bg-white text-orange-500 px-5 py-2 rounded-lg font-semibold hover:bg-gray-100 cursor-pointer"
        >
          Logout
        </button>
      </div>

      {/* Add Restaurant + Add Food */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Add Restaurant */}
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <div className="flex items-center gap-2 mb-4">
            <Building2 className="text-orange-500" />
            <h2 className="text-2xl font-bold">Add Restaurant</h2>
          </div>

          <input
            className="w-full border p-3 rounded-lg mb-4"
            placeholder="Restaurant Name"
            onChange={(e) =>
              setRestaurant({ ...restaurant, name: e.target.value })
            }
          />

          <input
            className="w-full border p-3 rounded-lg mb-4"
            placeholder="Location"
            onChange={(e) =>
              setRestaurant({ ...restaurant, location: e.target.value })
            }
          />

          <input
            className="w-full border p-3 rounded-lg mb-4"
            placeholder="Restaurant Image URL"
            onChange={(e) =>
              setRestaurant({
                ...restaurant,
                imageUrl: e.target.value,
              })
            }
          />

          <button
            className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 cursor-pointer"
            onClick={addRestaurant}
          >
            Add Restaurant
          </button>
        </div>

        {/* Add Food */}
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <div className="flex items-center gap-2 mb-4">
            <UtensilsCrossed className="text-green-500" />
            <h2 className="text-2xl font-bold">Add Food Item</h2>
          </div>

          <input
            className="w-full border p-3 rounded-lg mb-3"
            placeholder="Restaurant ID"
            onChange={(e) => setFood({ ...food, restaurantId: e.target.value })}
          />

          <input
            className="w-full border p-3 rounded-lg mb-3"
            placeholder="Food Name"
            onChange={(e) => setFood({ ...food, name: e.target.value })}
          />

          <input
            className="w-full border p-3 rounded-lg mb-3"
            placeholder="Price"
            onChange={(e) => setFood({ ...food, price: e.target.value })}
          />

          <input
            className="w-full border p-3 rounded-lg mb-3"
            placeholder="Category"
            onChange={(e) => setFood({ ...food, category: e.target.value })}
          />

          <input
            className="w-full border p-3 rounded-lg mb-4"
            placeholder="Image URL"
            onChange={(e) => setFood({ ...food, imageUrl: e.target.value })}
          />

          <button
            className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 cursor-pointer"
            onClick={addFood}
          >
            Add Food Item
          </button>
        </div>
      </div>

      {/* Manage Restaurants */}
      <div className="bg-white p-6 rounded-2xl shadow-lg mt-8">
        <h2 className="text-2xl font-bold mb-4 text-orange-500">
          Manage Restaurants
        </h2>

        {restaurants.map((r) => (
          <div
            key={r.restaurantId}
            className="flex justify-between items-center border-b py-3"
          >
            <div>
              <p className="font-semibold">{r.name}</p>
              <p className="text-gray-500 text-sm">{r.location}</p>

              <p
                className={`text-sm font-semibold ${
                  r.active ? "text-green-600" : "text-red-600"
                }`}
              >
                Status: {r.active ? "Active" : "Deactivated"}
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => editRestaurant(r)}
                className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer"
              >
                Edit
              </button>

              {r.active ? (
                <button
                  onClick={() => deactivateRestaurant(r.restaurantId)}
                  className="bg-red-500 text-white px-4 py-2 rounded cursor-pointer"
                >
                  Deactivate
                </button>
              ) : (
                <button
                  onClick={() => activateRestaurant(r.restaurantId)}
                  className="bg-green-500 text-white px-4 py-2 rounded cursor-pointer"
                >
                  Activate
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Manage Users */}
      <div className="bg-white p-6 rounded-2xl shadow-lg mt-8">
        <h2 className="text-2xl font-bold mb-4 text-green-500">Manage Users</h2>

        {users
          .filter((user) => user.role === "USER")
          .map((user) => (
            <div
              key={user.userId}
              className="flex justify-between items-center border-b py-3"
            >
              <div>
                <p className="font-semibold">{user.name}</p>
                <p className="text-gray-500 text-sm">{user.email}</p>
                <p className="text-sm">Role: {user.role}</p>

                <p
                  className={`text-sm font-semibold ${
                    user.active ? "text-green-600" : "text-red-600"
                  }`}
                >
                  Status: {user.active ? "Active" : "Deactivated"}
                </p>
              </div>

              {user.active ? (
                <button
                  onClick={() => deactivateUser(user.userId)}
                  className="bg-red-500 text-white px-4 py-2 rounded cursor-pointer"
                >
                  Deactivate
                </button>
              ) : (
                <button
                  onClick={() => activateUser(user.userId)}
                  className="bg-green-500 text-white px-4 py-2 rounded cursor-pointer"
                >
                  Activate
                </button>
              )}
            </div>
          ))}
      </div>
    </div>
  );
}
