import React, { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Backdrop, CircularProgress } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import ico_star_active from "../../assets/ico_star_active.png";
import ico_eye from "../../assets/ico_eye.png";
import ico_check from "../../assets/ico_check.png";
import ico_reload from "../../assets/ico_reload.png";
import ico_question from "../../assets/ico_question.png";
import ico_shipping from "../../assets/ico_shipping.png";
import ico_share from "../../assets/ico_share.png";
import ico_shipping2 from "../../assets/ico_shipping2.png";
import img_payment from "../../assets/img_payment.avif";
import useGetDetailProduct from "../../services/useGetDetailProduct";
import { useAddToCart } from "../../hooks/useAddToCart";
import useGetProductsByCategory from "../../hooks/useGetProductsByCategory";
import { formatBigNumber } from "../../libs/utils/format-big-number";
import BoxProduct from "../../components/BoxProduct";
import { deleteCartItem } from "../../services/cart-sevices";
import { setCart } from "../../store/features/cart/cartSlice";
import { toSlug } from "../../libs/utils/toSlug";

const DetailProduct = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const { user } = useSelector((state) => state.auth);
  const id = searchParams.get("id");
  const { detailProduct } = useGetDetailProduct(id);
  console.log(detailProduct);
  const { handleAddToCart } = useAddToCart();
  const { productsByCategory } = useGetProductsByCategory(
    detailProduct?.categoryId._id
  );
  const [selectedImg, setSelectedImg] = useState("");
  const [isAddToCart, setIsAddToCart] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const MAX_QUANTITY = 10;
  const MIN_QUANTITY = 1;

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []); // chạy 1 lần khi component mount

  const handleChangeImg = (url) => {
    setSelectedImg(url);
  };

  const handleDeceme = () => {
    setQuantity((prev) => Math.max(prev - 1, MIN_QUANTITY));
  };

  const handleInceme = () => {
    setQuantity((prev) => Math.min(prev + 1, MAX_QUANTITY));
  };

  const handleBuyNow = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      // Xóa tất cả sản phẩm trong giỏ hàng hiện tại
      if (cartItems.length > 0) {
        const deletePromises = cartItems.map((item) =>
          deleteCartItem(item.productId._id)
        );
        await Promise.all(deletePromises);
        dispatch(setCart([]));
      }

      // Thêm sản phẩm mới vào giỏ hàng
      await handleAddToCart(id, quantity, detailProduct.name);

      // Điều hướng đến trang thanh toán
      navigate("/order");
    } catch (error) {
      console.error("Error in handleBuyNow:", error);
    }
  };

  return detailProduct ? (
    <div className="container mt-18 md:mt-25 lg:mt-30">
      <nav className="flex items-center gap-2 text-sm mb-8">
        <Link to={"/"} className=" text-blue-600 underline transition-colors">
          Trang chủ
        </Link>
        <span className="text-gray-400">/</span>
        <span
          onClick={() =>
            navigate(`/products#${toSlug(detailProduct.categoryId.name)}`)
          }
          className=" text-blue-600 underline transition-colors cursor-pointer"
        >
          {detailProduct.categoryId.name}
        </span>
        <span className="text-gray-400">/</span>
        <span className="text-gray-900 font-medium">{detailProduct.name}</span>
      </nav>
      <div className="lg:grid grid-cols-5 gap-7 mt-4">
        <div className="col-span-3 flex gap-3 md:justify-center">
          <ul className="flex flex-col gap-4">
            {detailProduct.images.map((url) => (
              <li
                key={url}
                className={`${
                  (selectedImg ? selectedImg : detailProduct.images[0]) === url
                    ? "border-black border "
                    : ""
                } w-[85px] md:w-[120px] cursor-pointer p-2 rounded-md hover:border-black transition-all`}
                onClick={() => handleChangeImg(url)}
              >
                <img className="image" src={url} />
              </li>
            ))}
          </ul>
          <div className="overflow-hidden">
            <div className="rounded-xl overflow-hidden">
              <img
                className="image md:h-[600px] lg:h-[900px]"
                src={selectedImg ? selectedImg : detailProduct.images[0]}
              />
            </div>
          </div>
        </div>
        <div className="col-span-2 mt-6">
          <h2 className="text-xl lg:text-3xl font-semibold">
            {detailProduct.name}
          </h2>
          <ul className="flex items-center gap-1 mt-4">
            <li>
              <img className="size-4" src={ico_star_active} alt="" />
            </li>
            <li>
              <img className="size-4" src={ico_star_active} alt="" />
            </li>
            <li>
              <img className="size-4" src={ico_star_active} alt="" />
            </li>
            <li>
              <img className="size-4" src={ico_star_active} alt="" />
            </li>
            <li>
              <img
                className="size-4"
                src={ico_star_active}
                alt="ico_star_gray"
              />
            </li>
          </ul>

          <p className="mt-3 text-xl font-semibold">
            {formatBigNumber(detailProduct.price, true)}
          </p>

          <div className="mt-2 pt-2 border-t border-gray">
            <p className="flex items-center gap-2 mt-4">
              <span className="font-medium text-sm">Danh mục:</span>
              <span className="text-red-600 font-medium text-sm">
                {detailProduct.categoryId.name}
              </span>
            </p>
            <p className="flex items-center gap-2 mt-2">
              <img
                className="w-5 block animate-flicker"
                src={ico_eye}
                alt="ico_eye"
              />
              <span className="font-medium text-sm">35 Đang xem</span>
            </p>

            <p className="flex items-center gap-2 mt-6">
              <img className="w-5 block" src={ico_check} alt="ico_checked" />{" "}
              <span className="text-green font-medium text-sm">Còn hàng</span>
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center w-max relative">
                <button
                  onClick={() => handleDeceme()}
                  type="button"
                  className="text-lg block text-[0px] absolute left-4 cursor-pointer"
                >
                  <span className="text-2xl leading-6">-</span>
                </button>
                <input
                  type="text"
                  className="w-[120px] h-[50px] border px-10 border-gray rounded-full text-center"
                  value={quantity}
                  disabled
                />
                <button
                  onClick={() => handleInceme()}
                  type="button"
                  className="text-lg block text-[0px] absolute right-4 cursor-pointer"
                >
                  <span className="text-2xl leading-6">+</span>
                </button>
              </div>

              <button
                onClick={handleBuyNow}
                className="h-[50px] bg-black cursor-pointer text-white font-semibold text-sm px-10 md:px-40 lg:px-30 flex-1 rounded-full hover:bg-white border hover:border-black hover:text-black transition-all"
              >
                Buy now
              </button>
              <button
                onClick={() => {
                  handleAddToCart(id, quantity, detailProduct.name),
                    setIsAddToCart(true);
                  setTimeout(() => setIsAddToCart(false), 1500);
                }}
                className="h-10 text-xs bg-black cursor-pointer text-white font-semibold md:text-sm flex-1 rounded-full hover:bg hover:bg-white border hover:border-black hover:text-black transition-all"
              >
                Add To Cart
              </button>
            </div>

            <ul className="flex items-center gap-4 mt-6">
              <li>
                <button
                  type="button"
                  className="flex items-center gap-4 text-sm font-medium"
                >
                  <img className="w-4" src={ico_reload} alt="ico_reload" />
                  Compare
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="flex items-center gap-4 text-sm font-medium"
                >
                  <img className="w-4" src={ico_question} alt="ico_question" />
                  Question
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="flex items-center gap-4 text-sm font-medium"
                >
                  <img className="w-4" src={ico_shipping} alt="ico_shipping" />
                  Shipping info
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="flex items-center gap-4 text-sm font-medium"
                >
                  <img className="w-4" src={ico_share} alt="ico_share" />
                  Share
                </button>
              </li>
            </ul>

            <div className="flex items-center mt-6 mb-6 pt-6 pb-6 border-t border-b border-b-gray border-t-gray">
              <div>
                <img
                  className="block w-9"
                  src={ico_shipping2}
                  alt="ico_shipping2"
                />
              </div>
              <p className="flex-1 ml-4 pl-4 border-l border-l-[#d9d9d9] text-sm">
                Order in the next 22 hours 45 minutes to get it between <br />
                <span className="font-semibold underline">
                  Tuesday, Oct 22{" "}
                </span>{" "}
                <span className="mx-2">and</span>
                <span className="font-semibold underline">
                  {" "}
                  Saturday, Oct 26
                </span>
              </p>
            </div>

            <div className="p-[15px] rounded-xl border border-[#dedede] flex items-start gap-3">
              <div>
                <img src={ico_check} className="w-6 block" alt="ico_check" />
              </div>
              <div className="text-sm">
                <p className="text-lightGray">
                  Pickup available at{" "}
                  <span className="font-semibold text-black"> Akaze store</span>
                </p>
                <p className="text-xs text-lightGray mt-1">
                  Usually ready in 24 hours
                </p>
                <button type="button" className="underline text-xs mt-4">
                  View store information
                </button>
              </div>
            </div>

            <div className="text-center mt-6 p-6 bg-[#f6f6f6] rounded-lg">
              <p className="text-sm tracking-widest">Guaranteed Checkout</p>
              <img className="block mt-3" src={img_payment} alt="icon paymen" />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-9 lg:mt-24">
        <ul className="flex items-center lg:justify-center gap-6">
          <li>
            <button
              type="button"
              className="text-lg font-semibold py-2 px-4 bg-black text-white rounded-full"
            >
              Description
            </button>
          </li>
          <li>
            <button
              type="button"
              className="lg:block hidden text-lg font-semibold py-2 px-4 text-[#8a8a8a] hover:text-black transition-all"
            >
              Review
            </button>
          </li>
          <li>
            <button
              type="button"
              className="lg:block hidden text-lg font-semibold py-2 px-4 text-[#8a8a8a] hover:text-black transition-all"
            >
              Shipping
            </button>
          </li>
          <li>
            <button
              type="button"
              className="lg:block hidden text-lg font-semibold py-2 px-4 text-[#8a8a8a] hover:text-black transition-all"
            >
              Return
            </button>
          </li>
        </ul>

        <div className="mt-5 lg:mt-9">
          <p className="text-[#8a8a8a] leading-7">
            {detailProduct.description}
          </p>
        </div>
      </div>

      <div className="mt-24 mb-24">
        <h2 className="text-center text-lg lg:text-3xl font-semibold">
          You may also like
        </h2>
        <ul className="mt-8 md:grid grid-cols-2 lg:grid-cols-4 gap-7">
          {productsByCategory &&
            productsByCategory
              .slice(0, 4)
              .map((item) => <BoxProduct key={item._id} item={item} />)}
        </ul>
        <div
          className={`fixed top-20 md:top-30 -right-5 shadow-xl rounded-xl z-50 bg-white transition duration-300 ${
            isAddToCart ? "-translate-x-10" : "translate-x-full"
          }`}
        >
          <div className="bg-green-400">
            <p className="font-bold text-white text-center">THÊM THÀNH CÔNG</p>
          </div>
          <div className="flex gap-5 p-2">
            <img
              className="w-20 mt-2"
              src={detailProduct.images[0]}
              alt="img product"
            />
            <div className="flex flex-col gap-1">
              <p>
                {detailProduct.name.length > 20
                  ? detailProduct.name.slice(0, 20) + "..."
                  : detailProduct.name}
              </p>
              <p className="text-red-500 text-sm font-semibold">
                {formatBigNumber(detailProduct.price, true)}
              </p>
              <p className="text-sm">Số lượng: x{quantity}</p>
              <button
                onClick={() => navigate("/shopping-cart")}
                className="border border-black font-semibold text-sm rounded-md py-0.5 hover:bg-black hover:text-white transition-all duration-200 cursor-pointer mt-4"
              >
                Xem giỏ hàng
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <Backdrop
      sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
      open={true}
    >
      <div className="j-text-center">
        <CircularProgress color="inherit" />
      </div>
    </Backdrop>
  );
};
export default DetailProduct;
