import { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/orders/user/1").then((res) => setOrders(res.data));
  }, []);

  const payNow = async (orderId, totalPrice) => {
    await api.post(
      `/payments/pay/${orderId}?paymentMethod=UPI&amount=${totalPrice}`,
    );

    alert("Payment Successful ✅");
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="p-6">
        <h2 className="text-3xl font-bold mb-6">Your Orders</h2>

        {orders.length === 0 ? (
          <div className="bg-white p-6 rounded-xl shadow text-center">
            <h3 className="text-xl font-semibold text-gray-600">
              No orders found
            </h3>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {orders.map((order) => (
              <div
                key={order.orderId}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
              >
                <h3 className="text-xl font-bold mb-3 text-orange-500">
                  Order #{order.orderId}
                </h3>

                <div className="space-y-2">
                  <p>
                    <span className="font-semibold">Order Status:</span>{" "}
                    <span className="text-green-600">{order.status}</span>
                  </p>

                  <p>
                    <span className="font-semibold">Total Price:</span> ₹
                    {order.totalPrice}
                  </p>

                  <p>
                    <span className="font-semibold">Payment Status:</span>{" "}
                    {order.paymentStatus === "PAID" ? (
                      <span className="text-green-600 font-bold">PAID</span>
                    ) : (
                      <span className="text-red-500 font-bold">PENDING</span>
                    )}
                  </p>
                </div>

                {order.paymentStatus === "PENDING" && (
                  <button
                    className="mt-4 w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 cursor-pointer"
                    onClick={() => payNow(order.orderId, order.totalPrice)}
                  >
                    Pay Now
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
