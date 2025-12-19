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
      <section className="container mt-20 md:mt-25 lg:mt-30 mx-5">
        <div className="flex gap-1">
          <Link to={"/"}>
            <p className="text-sm text-blue-500 underline">Trang chủ</p>
          </Link>
          <p>/</p>
          <Link>
            <p className="text-sm text-blue-500 underline">Shopping cart</p>
          </Link>
        </div>

        <div className="mt-10">
          <div className="flex gap-5 items-center">
            <img className="w-10 lg:w-15" src={shopping} alt="" />
            <h2 className="font-semibold text-xl lg:text-2xl">SHOPPING CART</h2>
          </div>
          <div className="mt-5 h-1 w-full bg-black "></div>

          {cartItems.length > 0 ? (
            <div className="lg:flex justify-between mt-15">
              <ul className="flex flex-col gap-10 h-[550px] md:h-[600px] lg:h-[500px] overflow-y-auto scroll-smooth">
                {cartItems.map((item) => (
                  <li
                    key={item.productId._id}
                    className="flex gap-5 w-[350px] md:w-[650px] relative"
                  >
                    <Link
                      to={`/${toSlug(item.productId.name)}?id=${
                        item.productId._id
                      }`}
                    >
                      <img
                        className="w-[120px] md:w-40 h-40 md:h-[200px] object-cover rounded-md cursor-pointer"
                        src={item.productId.images[0]}
                        alt="image product"
                      />
                    </Link>
                    <div className="flex flex-col justify-between w-full">
                      <div>
                        <Link
                          to={`/${toSlug(item.productId.name)}?id=${
                            item.productId._id
                          }`}
                        >
                          <h3 className="font-semibold md:text-xl hover:underline">
                            {isSmall && item.productId.name.length > 20
                              ? item.productId.name.slice(0, 20) + "..."
                              : item.productId.name.slice(0, 35) + "..."}
                          </h3>
                        </Link>
                        <p className="text-red-500 mt-1 text-sm md:text-md">
                          {formatBigNumber(item.productId.price, true)}
                        </p>
                      </div>

                      <div className="p-1 border-2 border-red-700 w-fit">
                        <p className="text-sm text-red-700 font-semibold">
                          Đổi ý trong 15 ngày
                        </p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-black rounded-xl w-fit">
                          <button
                            onClick={() =>
                              handleDecrementCart(
                                item.productId._id,
                                item.quantity - 1
                              )
                            }
                            className="py-1 px-3 text-xl cursor-pointer"
                          >
                            <span>-</span>
                          </button>
                          <p className="p-1 font-semibold">{item.quantity}</p>
                          <button
                            onClick={() =>
                              handleAddToCart(
                                item.productId._id,
                                1,
                                item.productId.name
                              )
                            }
                            className="py-1 px-3 text-xl cursor-pointer"
                          >
                            <span>+</span>
                          </button>
                        </div>
                        <p className="text-red-700 font-semibold text-[18px] md:text-xl md:pr-10">
                          {formatBigNumber(
                            item.productId.price * item.quantity,
                            true
                          )}
                        </p>
                      </div>
                    </div>

                    <div
                      onClick={() => handleRemoveCartItem(item.productId._id)}
                      className="absolute top-0 right-0 md:right-10 cursor-pointer"
                    >
                      <img
                        className="w-7 hover:scale-120 transition duration-200"
                        src={remove}
                        alt=""
                      />
                    </div>
                  </li>
                ))}
              </ul>

              <div className="col-span-2 mt-15 lg:mt-0">
                <div className="p-7 bg-[#f7f4ef] rounded-lg">
                  <h3 className="uppercase font-medium text-sm">
                    FREE SHIPPING ON ORDERS $100.00
                  </h3>
                  <p className="text-sm mt-2">
                    Congratulations , you've got free shipping!
                  </p>
                  <p className="bg-[#14c100] w-full h-1 mt-5"></p>
                </div>

                <div className="p-6 mt-4 bg-[#f6f6f6] rounded-lg">
                  <span className="font-semibold">KHUYẾN MÃI</span>
                  <p className="mt-2 mb-6 text-md text-lightGray">
                    * Bạn được miễn phí vận chuyển cho đơn đặt hàng này
                  </p>
                  <p className="mt-6 font-semibold">
                    Total:{" "}
                    <span className="font-semibold text-red-600 text-xl">
                      {formatBigNumber(
                        cartItems.reduce(
                          (total, item) =>
                            total + item.productId.price * item.quantity,
                          0
                        ),
                        true
                      )}
                    </span>
                  </p>

                  <Link
                    to={"/order"}
                    className="flex items-center justify-center h-[50px] mt-6 bg-black w-full text-white font-semibold text-sm px-4 flex-1 rounded-full hover:bg hover:bg-white border hover:border-black hover:text-black transition-all"
                  >
                    Mua ngay
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-10 mt-10">
              <img
                className="w-50"
                src="https://assets.streamlinehq.com/image/private/w_800,h_800,ar_1/f_auto/v1/icons/shopping/empty-cart-2-e405751d7clznn3jg3mjx.png/empty-cart-2-tkssb1nltonvyup6zet80a.png?_a=DATAdtAAZAA0"
              />
              <button
                onClick={() => handleBuyNow()}
                className="font-semibold text-white bg-black px-4 py-2 rounded-md hover:bg-gray-700 transition duration-300 cursor-pointer"
              >
                Mua sắm ngay
              </button>
            </div>
          )}
        </div>
      </section>

      <div
        className={`fixed top-20 md:top-30 -right-5 shadow-xl rounded-xl z-50 bg-white transition duration-300 ${
          isDeleteProduct ? "-translate-x-10" : "translate-x-full"
        }`}
      >
        <div className="bg-green-500 p-2">
          <p className="font-semibold text-white">Xóa thành công sản phẩm</p>
        </div>
      </div>
    </>
  );
};
