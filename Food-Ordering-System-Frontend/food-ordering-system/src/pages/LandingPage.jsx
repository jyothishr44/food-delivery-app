// import { useNavigate } from "react-router-dom";

// export default function LandingPage() {
//   const navigate = useNavigate();

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-orange-500 via-orange-400 to-yellow-300 flex items-center justify-center px-4">
//       <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl max-w-5xl w-full overflow-hidden grid md:grid-cols-2">

//         {/* Left Section */}
//         <div className="p-10 flex flex-col justify-center">
//           <h1 className="text-5xl font-extrabold text-orange-500 mb-4">
//             FoodieHub 🍔
//           </h1>

//           <h2 className="text-3xl font-bold text-gray-800 mb-4">
//             Delicious Food Delivered To Your Doorstep
//           </h2>

//           <p className="text-gray-600 text-lg mb-8">
//             Browse restaurants, explore menus, place orders and enjoy
//             your favorite meals anytime, anywhere.
//           </p>

//           <div className="flex gap-4">
//             <button
//               onClick={() => navigate("/login")}
//               className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg transition cursor-pointer"
//             >
//               Login
//             </button>

//             <button
//               onClick={() => navigate("/register")}
//               className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg transition cursor-pointer"
//             >
//               Register
//             </button>
//           </div>

//           <div className="mt-8 text-gray-500">
//             <p>✔ Browse Restaurants</p>
//             <p>✔ Add Food To Cart</p>
//             <p>✔ Place Orders Securely</p>
//             <p>✔ Fast & Easy Experience</p>
//           </div>
//         </div>

//         {/* Right Section */}
//         <div className="hidden md:flex items-center justify-center bg-orange-50 p-8">
//           <img
//             src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1000"
//             alt="Food"
//             className="rounded-3xl shadow-xl h-[500px] object-cover"
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen flex justify-center items-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600')",
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-10 w-[90%] max-w-4xl text-white">
        <div className="text-center">
          <h1 className="text-6xl font-extrabold mb-4">🍔 FoodieHub</h1>

          <p className="text-xl text-gray-200 mb-8">
            Delicious food from your favorite restaurants, delivered straight to
            your doorstep.
          </p>
        </div>

        <div className="flex justify-center gap-6 mb-10">
          <button
            onClick={() => navigate("/login")}
            className="bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-xl font-semibold text-lg shadow-lg transition cursor-pointer"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/register")}
            className="bg-green-500 hover:bg-green-600 px-8 py-3 rounded-xl font-semibold text-lg shadow-lg transition cursor-pointer"
          >
            Register
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="bg-white/10 p-5 rounded-xl">
            <h2 className="text-4xl mb-2">🍽️</h2>
            <p className="font-semibold">100+ Restaurants</p>
          </div>

          <div className="bg-white/10 p-5 rounded-xl">
            <h2 className="text-4xl mb-2">🚚</h2>
            <p className="font-semibold">Fast Delivery</p>
          </div>

          <div className="bg-white/10 p-5 rounded-xl">
            <h2 className="text-4xl mb-2">⭐</h2>
            <p className="font-semibold">Top Rated Foods</p>
          </div>
        </div>

        <p className="text-center mt-8 text-gray-300">
          Already registered? Login • New user? Register and start ordering
        </p>

        <div className="mt-10 pt-6 border-t border-white/20 text-center text-gray-300">
          <p className="font-semibold text-white">Developed by Jyothish R</p>

          <p className="text-sm mt-1">Full Stack Java Developer</p>

          {/* <p className="text-sm mt-2">
            Spring Boot • React • MySQL • Tailwind CSS
          </p> */}

          <p className="text-orange-300 text-xs mt-4">
            © 2026 FoodieHub. All Rights Reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
