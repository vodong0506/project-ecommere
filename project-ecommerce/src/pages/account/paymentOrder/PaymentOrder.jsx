import React, { useState } from "react";
import { checkoutOrder } from "../../../services/order-sevicers";
import { useDispatch, useSelector } from "react-redux";
import { setCart } from "../../../store/features/cart/cartSlice";

export const PaymentOrder = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.auth.user);
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [success, setSuccess] = useState(false);
  const handleCheckout = async () => {
    if (!address || !phone) {
      alert("Vui lòng nhập địa chỉ và số điện thoại");
      return;
    }

    const orderData = {
      userId: user._id,
      items: cartItems.map((item) => ({
        productId: item.productId._id,
        amount: item.quantity,
        price: item.productId.price,
      })),
      address,
      phone,
    };

    try {
      await checkoutOrder(orderData);
      dispatch(setCart([])); // Clear cart on success
      setSuccess(true);
    } catch (err) {
      console.error("Checkout error:", err);
      alert("Có lỗi khi đặt hàng");
    }
  };
    if (success) return <p>✅ Đặt hàng thành công!</p>;
  return (
    <div className="max-w-md mx-auto p-4 border mt-6">
      <h2 className="text-lg font-bold mb-2">Thông tin giao hàng</h2>
      <input
        type="text"
        placeholder="Địa chỉ"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        className="w-full border px-2 py-1 mb-2"
      />
      <input
        type="text"
        placeholder="Số điện thoại"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="w-full border px-2 py-1 mb-2"
      />
      <button
        onClick={handleCheckout}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Xác nhận đặt hàng
      </button>
    </div>
  );
};
