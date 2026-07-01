// import { useState } from "react";
// import api from "../api/api";

// export default function Register() {
//   const [form, setForm] = useState({});

//   const register = async () => {
//     await api.post("/auth/register", form);
//     alert("Registered Successfully");
//   };

//   return (
//     <div>
//       <h2>Register</h2>
//       <input
//         placeholder="name"
//         onChange={(e) => setForm({ ...form, name: e.target.value })}
//       />
//       <input
//         placeholder="email"
//         onChange={(e) => setForm({ ...form, email: e.target.value })}
//       />
//       <input
//         placeholder="password"
//         onChange={(e) => setForm({ ...form, password: e.target.value })}
//       />
//       <button onClick={register}>Register</button>
//     </div>
//   );
// }

import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const register = async () => {
    try {
      await api.post("/auth/register", form);

      alert("Registration Successful ✅");
      navigate("/");
    } catch (error) {
      if (error.response?.data === "Email already exists") {
        alert("User already exists with this email 📧");
      } else {
        alert("Registration Failed ❌");
      }
    }
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h2 className="text-3xl font-bold text-center mb-6 text-orange-500">
          Register
        </h2>

        <input
          className="w-full border p-3 mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="w-full border p-3 mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          className="w-full border p-3 mb-6 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button
          onClick={register}
          className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition cursor-pointer"
        >
          Register
        </button>
        <p className="text-center mt-4">
          Already have an account?
          <span
            className="text-orange-500 cursor-pointer ml-1"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
