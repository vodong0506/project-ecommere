import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { formatBigNumber } from "../../../libs/utils/format-big-number";
import { useAddToCart } from "../../../hooks/useAddToCart";
import { deleteCartItem, updateCart } from "../../../services/cart-sevices";
import shopping from "../../../assets/shopping.png";
import { setCart } from "../../../store/features/cart/cartSlice";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import remove from "../../../assets/remove.png";
import { toSlug } from "../../../libs/utils/toSlug";

export const ShoppingCart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const { handleAddToCart } = useAddToCart();
  const navigate = useNavigate();
  const [isSmall, setIsSmall] = useState(window.innerWidth <= 430);
  const [isDeleteProduct, setIsDeleteProduct] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsSmall(window.innerWidth <= 430);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []); // chạy 1 lần khi component mount

  const handleDecrementCart = async (productId, quantity) => {
    const res = await updateCart(productId, quantity);
    if (res.status === 200) {
      dispatch(setCart(res.data.items));
    }
  };

  const handleRemoveCartItem = async (productId) => {
    const res = await deleteCartItem(productId);
    if (res.status === 200) {
      setIsDeleteProduct(true);
      setTimeout(() => {
        setIsDeleteProduct(false);
      }, 1500);
      toast.success("Xóa thành công", {
        position: "top-center",
      });
      dispatch(setCart(res.data.items));
    }
  };

  const handleBuyNow = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    navigate("/products");
  };

  return (
    <>
      <section className="container max-w-7xl mt-20 md:mt-25 lg:mt-30 mx-auto px-4 md:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-8">
          <Link to={"/"} className=" text-blue-600 underline transition-colors">
            Trang chủ
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-900 font-medium">Giỏ hàng</span>
        </nav>

        <div className="mb-12">
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-gray-100 p-3 rounded-lg">
              <img
                className="w-6 h-6 lg:w-8 lg:h-8"
                src={shopping}
                alt="shopping cart icon"
              />
            </div>
            <h1 className="font-bold text-2xl lg:text-3xl text-gray-900">
              GIỎ HÀNG CỦA BẠN
            </h1>
          </div>
          <div className="h-0.5 w-full bg-linear-to-r from-gray-200 via-gray-400 to-gray-200"></div>

          {cartItems.length > 0 ? (
            <div className="lg:flex lg:gap-8 mt-8 lg:items-start">
              {/* Cart Items List */}
              <div className="lg:w-2/3">
                <ul className="flex flex-col gap-6 max-h-[600px] lg:max-h-[650px] overflow-y-auto scroll-smooth pr-2 pb-4">
                  {cartItems.map((item) => (
                    <li
                      key={item.productId._id}
                      className="flex gap-4 p-4 md:p-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 relative"
                    >
                      {/* Product Image */}
                      <Link
                        to={`/${toSlug(item.productId.name)}?id=${
                          item.productId._id
                        }`}
                        className="shrink-0"
                      >
                        <img
                          className="w-24 h-24 md:w-32 md:h-32 lg:w-36 lg:h-36 object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity border border-gray-100"
                          src={item.productId.images[0]}
                          alt={item.productId.name}
                        />
                      </Link>

                      {/* Product Info */}
                      <div className="flex flex-col justify-between flex-1 min-w-0">
                        <div className="flex-1">
                          <Link
                            to={`/${toSlug(item.productId.name)}?id=${
                              item.productId._id
                            }`}
                            className="block"
                          >
                            <h3 className="font-semibold text-base md:text-lg lg:text-xl text-gray-900 hover:underline transition-colors line-clamp-2 mb-2">
                              {isSmall && item.productId.name.length > 20
                                ? item.productId.name.slice(0, 20) + "..."
                                : item.productId.name.slice(0, 35) + "..."}
                            </h3>
                          </Link>
                          <p className="text-red-600 font-bold text-base md:text-lg mb-3">
                            {formatBigNumber(item.productId.price, true)}
                          </p>

                          {/* Return Policy Badge */}
                          <div className="inline-flex items-center px-3 py-1 bg-red-50 border border-red-200 rounded-md mb-4">
                            <p className="text-xs md:text-sm text-red-700 font-medium">
                              Đổi ý trong 15 ngày
                            </p>
                          </div>
                        </div>

                        {/* Quantity and Total Price */}
                        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                          {/* Quantity Selector */}
                          <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                            <button
                              onClick={() =>
                                handleDecrementCart(
                                  item.productId._id,
                                  item.quantity - 1
                                )
                              }
                              className="py-2 px-3 md:px-4 text-lg md:text-xl font-semibold text-gray-700 hover:bg-gray-100 active:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                              disabled={item.quantity <= 1}
                            >
                              <span>−</span>
                            </button>
                            <div className="py-2 px-4 md:px-6 bg-gray-50 border-x border-gray-300">
                              <p className="font-semibold text-base md:text-lg text-gray-900 min-w-8 text-center">
                                {item.quantity}
                              </p>
                            </div>
                            <button
                              onClick={() =>
                                handleAddToCart(
                                  item.productId._id,
                                  1,
                                  item.productId.name
                                )
                              }
                              className="py-2 px-3 md:px-4 text-lg md:text-xl font-semibold text-gray-700 hover:bg-gray-100 active:bg-gray-200 transition-colors"
                            >
                              <span>+</span>
                            </button>
                          </div>

                          {/* Subtotal */}
                          <div className="text-right">
                            <p className="text-xs text-gray-500 mb-1">Tổng</p>
                            <p className="text-red-600 font-bold text-lg md:text-xl">
                              {formatBigNumber(
                                item.productId.price * item.quantity,
                                true
                              )}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => handleRemoveCartItem(item.productId._id)}
                        className="absolute top-4 right-4 p-2 hover:bg-red-50 rounded-full transition-colors group"
                        aria-label="Xóa sản phẩm"
                      >
                        <img
                          className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform"
                          src={remove}
                          alt="Xóa"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Order Summary */}
              <div className="lg:w-1/3 mt-8 lg:mt-0 lg:sticky lg:top-4">
                {/* Free Shipping Banner */}
                <div className="p-6 bg-linear-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-xl shadow-sm mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <svg
                      className="w-5 h-5 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <h3 className="uppercase font-bold text-xs text-gray-800 tracking-wide">
                      MIỄN PHÍ VẬN CHUYỂN
                    </h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Chúc mừng! Bạn được miễn phí vận chuyển cho đơn hàng này.
                  </p>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-linear-to-r from-green-500 to-green-600 rounded-full w-full"></div>
                  </div>
                </div>

                {/* Order Summary Card */}
                <div className="p-6 bg-white border border-gray-200 rounded-xl shadow-lg">
                  <h3 className="font-bold text-lg text-gray-900 mb-4 pb-3 border-b border-gray-200">
                    TÓM TẮT ĐƠN HÀNG
                  </h3>

                  {/* Promotion Info */}
                  <div className="mb-6">
                    <span className="font-semibold text-sm text-gray-700 block mb-2">
                      KHUYẾN MÃI
                    </span>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      • Bạn được miễn phí vận chuyển cho đơn đặt hàng này
                    </p>
                  </div>

                  {/* Total */}
                  <div className="mb-6 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-lg text-gray-900">
                        Tổng cộng:
                      </span>
                      <span className="font-bold text-2xl text-red-600">
                        {formatBigNumber(
                          cartItems.reduce(
                            (total, item) =>
                              total + item.productId.price * item.quantity,
                            0
                          ),
                          true
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <Link
                    to={"/order"}
                    className="flex items-center justify-center h-12 md:h-14 w-full bg-black text-white font-bold text-sm md:text-base rounded-lg hover:bg-white hover:border hover:border-black hover:text-black active:bg-gray-900 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                  >
                    Thanh toán ngay
                  </Link>

                  {/* Security Badge */}
                  <div className="mt-4 text-center">
                    <p className="text-xs text-gray-500">
                      🔒 Thanh toán an toàn & bảo mật
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 md:py-24">
              <div className="mb-8">
                <img
                  className="w-48 h-48 md:w-64 md:h-64"
                  src="https://assets.streamlinehq.com/image/private/w_800,h_800,ar_1/f_auto/v1/icons/shopping/empty-cart-2-e405751d7clznn3jg3mjx.png/empty-cart-2-tkssb1nltonvyup6zet80a.png?_a=DATAdtAAZAA0"
                  alt="Empty cart"
                />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                Giỏ hàng của bạn đang trống
              </h3>
              <p className="text-gray-600 mb-8 text-center max-w-md">
                Hãy khám phá thêm nhiều sản phẩm tuyệt vời và thêm chúng vào giỏ
                hàng của bạn
              </p>
              <button
                onClick={() => handleBuyNow()}
                className="font-bold cursor-pointer text-white bg-black px-8 py-3 rounded-lg hover:bg-gray-800 active:bg-gray-900 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Bắt đầu mua sắm
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Success Notification */}
      <div
        className={`fixed top-24 md:top-28 right-4 z-50 transition-all duration-300 ease-in-out ${
          isDeleteProduct
            ? "translate-x-0 opacity-100"
            : "translate-x-full opacity-0"
        }`}
      >
        <div className="bg-white rounded-lg shadow-2xl border border-gray-200 overflow-hidden min-w-[280px]">
          <div className="bg-linear-to-r from-green-500 to-green-600 px-6 py-4">
            <div className="flex items-center gap-3">
              <svg
                className="w-6 h-6 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <p className="font-bold text-white text-sm">Xóa thành công</p>
            </div>
          </div>
          <div className="px-6 py-3 bg-white">
            <p className="text-sm text-gray-700">
              Sản phẩm đã được xóa khỏi giỏ hàng
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
