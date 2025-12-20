import React, { useState, useEffect } from "react";
import { checkoutOrder } from "../../../services/order-sevicers";
import { useDispatch, useSelector } from "react-redux";
import { setCart } from "../../../store/features/cart/cartSlice";
import { formatBigNumber } from "../../../libs/utils/format-big-number";
import { Link, useNavigate } from "react-router-dom";
import { toSlug } from "../../../libs/utils/toSlug";
import img_order from "../../../assets/img_order.webp";
import done from "../../../assets/done.png";
import { deleteCartItem } from "../../../services/cart-sevices";

export const PaymentOrder = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.auth.user);

  const [formData, setFormData] = useState({
    fullName: user?.name || "",
    phone: user?.phone || "",
    address: "",
    note: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (cartItems.length === 0 && !success) {
      navigate("/shopping-cart");
    }
  }, [cartItems.length, navigate, success]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Vui lòng nhập họ tên";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Vui lòng nhập số điện thoại";
    } else if (!/^[0-9]{10,11}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Số điện thoại không hợp lệ";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Vui lòng nhập địa chỉ giao hàng";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleCheckout = async () => {
    if (!validateForm()) {
      return;
    }

    if (cartItems.length === 0) {
      alert("Giỏ hàng của bạn đang trống");
      return;
    }

    setLoading(true);

    const orderData = {
      userId: user._id,
      items: cartItems.map((item) => ({
        productId: item.productId._id,
        amount: item.quantity,
        price: item.productId.price,
      })),
      address: formData.address,
      phone: formData.phone,
    };

    console.log("Order data being sent:", orderData);

    try {
      const response = await checkoutOrder(orderData);
      console.log("Checkout success:", response);

      // Xóa tất cả items trong giỏ hàng từ backend
      const clearCartPromises = cartItems.map((item) =>
        deleteCartItem(item.productId._id)
      );
      await Promise.all(clearCartPromises);

      // Clear cart trong Redux store
      dispatch(setCart([]));
      setOrderId(response.data?.orderId || response.data?._id || null);
      setSuccess(true);
    } catch (err) {
      console.error("Checkout error:", err);
      console.error("Error response:", err.response?.data);
      const errorMessage =
        err.response?.data?.message ||
        err.response?.data?.error ||
        (err.response?.data && JSON.stringify(err.response.data)) ||
        err.message ||
        "Có lỗi khi đặt hàng. Vui lòng thử lại!";
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const calculateSubtotal = () => {
    return cartItems.reduce(
      (total, item) => total + item.productId.price * item.quantity,
      0
    );
  };

  const calculateShipping = () => {
    const subtotal = calculateSubtotal();
    return subtotal >= 100000 ? 0 : 30000; // Free shipping over 100k
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateShipping();
  };

  if (success) {
    return (
      <section className="container mt-20 md:mt-25 lg:mt-30 mx-5">
        <div className="flex gap-1 mb-10">
          <Link to={"/"}>
            <p className="text-sm text-blue-500 underline">Trang chủ</p>
          </Link>
          <p>/</p>
          <Link to={"/shopping-cart"}>
            <p className="text-sm text-blue-500 underline">Giỏ hàng</p>
          </Link>
          <p>/</p>
          <p className="text-sm">Đặt hàng thành công</p>
        </div>

        <div className="max-w-2xl mx-auto text-center py-20">
          <div className="mb-8 animate-zoomIn">
            <img src={done} alt="Success" className="w-24 h-24 mx-auto mb-6" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-green-600">
            Đặt hàng thành công!
          </h1>
          <p className="text-gray-600 mb-2">
            Cảm ơn bạn đã đặt hàng tại cửa hàng của chúng tôi
          </p>
          {orderId && (
            <p className="text-sm text-gray-500 mb-8">
              Mã đơn hàng: <span className="font-semibold">{orderId}</span>
            </p>
          )}
          <p className="text-gray-600 mb-8">
            Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất để xác nhận
            đơn hàng
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to={"/products"}
              className="bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition-all"
            >
              Tiếp tục mua sắm
            </Link>
            <Link
              to={"/profile"}
              className="bg-gray-200 text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-300 transition-all"
            >
              Xem đơn hàng
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (cartItems.length === 0) {
    return null;
  }

  return (
    <section className="container mt-20 md:mt-25 lg:mt-30 mx-5">
      <div className="flex gap-1 mb-10">
        <Link to={"/"}>
          <p className="text-sm text-blue-500 underline">Trang chủ</p>
        </Link>
        <p>/</p>
        <Link to={"/cart"}>
          <p className="text-sm text-blue-500 underline">Giỏ hàng</p>
        </Link>
        <p>/</p>
        <p className="text-sm">Thanh toán</p>
      </div>

      <div className="flex gap-5 items-center mb-5">
        <img className="w-10 lg:w-15" src={img_order} alt="" />
        <h2 className="font-semibold text-xl lg:text-2xl">
          THANH TOÁN ĐƠN HÀNG
        </h2>
      </div>
      <div className="mt-5 h-1 w-full bg-black mb-10"></div>

      <div className="lg:grid lg:grid-cols-3 gap-8 mb-20">
        {/* Left Column - Order Summary */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
            <h3 className="text-xl font-semibold mb-6 pb-4 border-b">
              Tóm tắt đơn hàng
            </h3>
            <div className="space-y-4 max-h-[500px] overflow-y-auto">
              {cartItems.map((item) => (
                <div
                  key={item.productId._id}
                  className="flex gap-4 pb-4 border-b last:border-b-0"
                >
                  <Link
                    to={`/${toSlug(item.productId.name)}?id=${
                      item.productId._id
                    }`}
                    className="shrink-0"
                  >
                    <img
                      className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-md"
                      src={item.productId.images[0]}
                      alt={item.productId.name}
                    />
                  </Link>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <Link
                        to={`/${toSlug(item.productId.name)}?id=${
                          item.productId._id
                        }`}
                      >
                        <h4 className="font-semibold text-base md:text-lg hover:underline">
                          {item.productId.name}
                        </h4>
                      </Link>
                      <p className="text-red-500 mt-1 text-sm md:text-base">
                        {formatBigNumber(item.productId.price, true)}
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-gray-600 text-sm">
                        Số lượng:{" "}
                        <span className="font-semibold">{item.quantity}</span>
                      </p>
                      <p className="text-red-600 font-semibold text-base md:text-lg">
                        {formatBigNumber(
                          item.productId.price * item.quantity,
                          true
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Shipping Information Form */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-6 pb-4 border-b">
              Thông tin giao hàng
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Họ và tên <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Nhập họ và tên người nhận"
                  className={`w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black transition-all ${
                    errors.fullName ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.fullName && (
                  <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Số điện thoại <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Nhập số điện thoại"
                  className={`w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black transition-all ${
                    errors.phone ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Địa chỉ giao hàng <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Nhập địa chỉ chi tiết (số nhà, tên đường, phường/xã, quận/huyện, tỉnh/thành phố)"
                  rows={3}
                  className={`w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black transition-all resize-none ${
                    errors.address ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.address && (
                  <p className="text-red-500 text-sm mt-1">{errors.address}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ghi chú (tùy chọn)
                </label>
                <textarea
                  name="note"
                  value={formData.note}
                  onChange={handleInputChange}
                  placeholder="Ghi chú cho người giao hàng..."
                  rows={2}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black transition-all resize-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Order Total */}
        <div className="lg:col-span-1">
          <div className="sticky top-20">
            <div className="bg-[#f6f6f6] rounded-lg p-6 border border-gray-200">
              <h3 className="text-lg font-semibold mb-4 pb-4 border-b">
                Tổng thanh toán
              </h3>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-gray-700">
                  <span>Tạm tính:</span>
                  <span className="font-medium">
                    {formatBigNumber(calculateSubtotal(), true)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Phí vận chuyển:</span>
                  <span className="font-medium">
                    {calculateShipping() === 0 ? (
                      <span className="text-green-600">Miễn phí</span>
                    ) : (
                      formatBigNumber(calculateShipping(), true)
                    )}
                  </span>
                </div>
                {calculateSubtotal() < 100000 && (
                  <div className="bg-[#f7f4ef] rounded-lg p-4 mt-4">
                    <p className="text-sm text-gray-600">
                      Mua thêm{" "}
                      <span className="font-semibold text-red-600">
                        {formatBigNumber(100000 - calculateSubtotal(), true)}
                      </span>{" "}
                      để được miễn phí vận chuyển!
                    </p>
                  </div>
                )}
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Tổng cộng:</span>
                  <span className="text-2xl font-bold text-red-600">
                    {formatBigNumber(calculateTotal(), true)}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={loading}
                className={`w-full bg-black text-white py-4 rounded-full font-semibold text-base transition-all cursor-pointer ${
                  loading
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:bg-white hover:text-black border border-black"
                }`}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="loader text-white text-sm"></span>
                  </span>
                ) : (
                  "Xác nhận đặt hàng"
                )}
              </button>

              <p className="text-xs text-gray-500 text-center mt-4">
                Bằng việc đặt hàng, bạn đồng ý với{" "}
                <Link to="#" className="underline">
                  Điều khoản sử dụng
                </Link>{" "}
                của chúng tôi
              </p>
            </div>

            <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-sm mb-2 text-blue-900">
                🔒 Bảo mật thanh toán
              </h4>
              <p className="text-xs text-blue-700">
                Thông tin thanh toán của bạn được bảo mật và mã hóa
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
