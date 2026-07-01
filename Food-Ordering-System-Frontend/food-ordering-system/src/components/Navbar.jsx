import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="bg-orange-500 text-white flex justify-between px-8 py-4 shadow-lg">
      <h1
        className="text-2xl font-bold cursor-pointer"
        onClick={() => navigate("/home")}
      >
        FoodieHub
      </h1>

      <div className="flex gap-6">
        <button className="cursor-pointer" onClick={() => navigate("/home")}>
          Home
        </button>

        <button className="cursor-pointer" onClick={() => navigate("/cart")}>
          Cart
        </button>

        <button className="cursor-pointer" onClick={() => navigate("/orders")}>
          Orders
        </button>

        <button className="cursor-pointer" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}
