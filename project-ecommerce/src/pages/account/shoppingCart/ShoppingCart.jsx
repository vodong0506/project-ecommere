import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { formatBigNumber } from "../../../libs/utils/format-big-number";
import ico_trash from "../../../assets/ico_trash.png";
import { useAddToCart } from "../../../hooks/useAddToCart";
import { deleteCartItem, updateCart } from "../../../services/cart-services";
import { setCart } from "../../../store/features/cart/cartSlice";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
export const ShoppingCart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const { handleAddToCart } = useAddToCart();
  console.log(cartItems, "cartItems");
  const handleDecrementCart = async (productId, quantity) => {
    console.log(productId, "productId");
    const res = await updateCart(productId, quantity);
    if (res.status === 200) {
      dispatch(setCart(res.data.items));
    }
  };

  const handleRemoveCartItem = async (productId) => {
    const res = await deleteCartItem(productId);
    if (res.status === 200) {
      toast.success("Xóa thành công", {
        position: "top-center",
      });
      dispatch(setCart(res.data.items));
    }
  };
  return (
    <>
      {cartItems.length > 0 ? (
        <section className="">
          <div className="pt-20">
            <h2 className="text-3xl font-semibold text-center">
              Shopping Cart
            </h2>
            <div className="container">
              <div className="grid grid-cols-6 mt-10 gap-8">
                <div className="col-span-4">
                  <div className="border border-gray rounded-lg">
                    <div className="flex">
                      <div className="p-5 border border-gray w-2/4 flex items-center justify-center">
                        Product
                      </div>
                      <div className="p-5 border border-gray w-1/4 flex items-center justify-center">
                        Quantity
                      </div>
                      <div className="p-5 border border-gray w-1/4 flex items-center justify-center">
                        Total
                      </div>
                      <div className="p-5 border border-gray w-1/4 flex items-center justify-center"></div>
                    </div>

                    {cartItems.map((product) => (
                      <div className="flex">
                        <div className="p-5 border border-gray w-2/4">
                          <div className="flex items-center gap-3">
                            <div className="w-32 overflow-hidden">
                              <img
                                className="image"
                                src={product.productId.images[0]}
                                alt=""
                              />
                            </div>
                            <div>
                              <p className="text-xs uppercase">
                                {product.productId.name}
                              </p>
                              <span className="text-xs">
                                {formatBigNumber(product.productId.price, true)}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="p-5 border border-gray w-1/4 flex justify-center">
                          <div className="flex items-center w-max relative">
                            <button
                              onClick={() =>
                                handleDecrementCart(
                                  product.productId._id,
                                  product.quantity - 1
                                )
                              }
                              disabled={product.quantity === 1}
                              className="text-lg block text-[0px] absolute left-4"
                            >
                              <span className="text-2xl leading-[24px]">-</span>
                            </button>
                            <input
                              type="text"
                              className="w-[120px] h-[40px] border px-10 border-black rounded-full text-center"
                              value={product.quantity}
                            />
                            <button
                              onClick={() =>
                                handleAddToCart(
                                  product.productId._id,
                                  1,
                                  product.productId.name
                                )
                              }
                              className="text-lg block text-[0px] absolute right-4"
                            >
                              <span className="text-2xl leading-[24px]">+</span>
                            </button>
                          </div>
                        </div>
                        <div className="p-5 border border-gray w-1/4 flex items-center justify-center">
                          {formatBigNumber(
                            product.productId.price * product.quantity,
                            true
                          )}
                        </div>
                        <div className="p-5 border border-gray w-1/4 flex items-center justify-center">
                          <button
                            onClick={() =>
                              handleRemoveCartItem(product.productId._id)
                            }
                          >
                            <img
                              className="block size-5"
                              src={ico_trash}
                              alt=""
                            />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-9">
                    <p className="text-md">Special instructions for seller</p>

                    <textarea
                      name=""
                      id=""
                      placeholder="how can we help you?"
                      className="text-md mt-3 border border-gray p-5 w-full"
                      rows="5"
                    ></textarea>
                  </div>
                </div>
                <div className="col-span-2">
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
                    <span>Coupon</span>
                    <p className="mt-2 mb-6 text-md text-lightGray">
                      * Discount will be calculated and applied at checkout
                    </p>
                    <input
                      type="text"
                      className="h-10 px-6 text-sm border border-gray rounded-md w-full"
                      placeholder="Coupon code"
                    />
                    <p className="mt-6 font-semibold">
                      Total:
                      {formatBigNumber(
                        cartItems.reduce(
                          (total, item) =>
                            total + item.productId.price * item.quantity,
                          0
                        )
                      )}
                    </p>

                    <Link
                      to={"/order"}
                      className="flex items-center justify-center h-[50px] mt-6 bg-black w-full text-white font-semibold text-sm px-4 flex-1 rounded-full hover:bg hover:bg-white border hover:border-black hover:text-black transition-all"
                    >
                      Check out
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <img src="https://assets.streamlinehq.com/image/private/w_800,h_800,ar_1/f_auto/v1/icons/shopping/empty-cart-2-e405751d7clznn3jg3mjx.png/empty-cart-2-tkssb1nltonvyup6zet80a.png?_a=DATAdtAAZAA0" />
      )}
    </>
  );
};
