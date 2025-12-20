import React, { useEffect, useState } from "react";
import ico_star_active from "../assets/ico_star_active.png";
import { toSlug } from "../libs/utils/toSlug";
import { formatBigNumber } from "../libs/utils/format-big-number";
import { Link, useNavigate } from "react-router-dom";
import { useAddToCart } from "../hooks/useAddToCart";
import ico_check from "../assets/ico_check.png";
import ico_remove from "../assets/remove.png";
import img_payment from "../assets/img_payment.avif";

const BoxProduct = ({ item }) => {
  const { handleAddToCart } = useAddToCart();
  const [isHoveringImage, setIsHoveringImage] = useState(false);
  const [isAddToCart, setIsAddToCart] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedImg, setSelectedImg] = useState("");
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const MAX_QUANTITY = 10;
  const MIN_QUANTITY = 1;
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen && item.attributes?.Size?.length) {
      setSize(item.attributes.Size[0]);
    }
  }, [isOpen, item]);

  const handleDecrementCart = () => {
    setQuantity((prev) => Math.max(prev - 1, MIN_QUANTITY));
  };

  const handleIncrementCart = () => {
    setQuantity((prev) => Math.min(prev + 1, MAX_QUANTITY));
  };

  return (
    <>
      <li className="mt-6 md:mt-0 text-center group relative bg-white rounded-xl pb-3 list-none">
        {/* {item.salePercent ? (
          <span className="absolute py-1 text-xs px-2 top-3 left-3 bg-red-600 text-white rounded-xl">
            -{item.salePercent}%
          </span>
        ) : (
          ""
        )} */}

        <div className="bg-red">
          {item.amount ? (
            ""
          ) : (
            <span className="absolute py-1 text-xs px-2 top-3 left-3 bg-black text-white rounded-xl">
              Out of stock
            </span>
          )}

          <Link
            to={`/products/:${toSlug(item.name)}?id=${item._id}`}
            className="rounded-xl bg-white lg:h-[385px]"
            onMouseEnter={() => setIsHoveringImage(true)}
            onMouseLeave={() => setIsHoveringImage(false)}
          >
            <div className="relative h-[385px] w-full">
              <img
                className={`absolute inset-0 h-full w-full rounded-xl object-cover transition-opacity duration-400 ${
                  isHoveringImage && item.images[1]
                    ? "opacity-0"
                    : "opacity-100"
                }`}
                src={item.images[0]}
                alt=""
              />
              {item.images[1] && (
                <img
                  className={`absolute inset-0 h-full w-full rounded-xl object-cover transition-opacity duration-400 ${
                    isHoveringImage ? "opacity-100" : "opacity-0"
                  }`}
                  src={item.images[1]}
                  alt=""
                />
              )}
            </div>
          </Link>
          <div className="flex justify-center items-center gap-1 mt-5">
            <img
              className="w-4 h-4 inline-block"
              src={ico_star_active}
              alt=""
            />
            <img
              className="w-4 h-4 inline-block"
              src={ico_star_active}
              alt=""
            />
            <img
              className="w-4 h-4 inline-block"
              src={ico_star_active}
              alt=""
            />
            <img
              className="w-4 h-4 inline-block"
              src={ico_star_active}
              alt=""
            />
            <img
              className="w-4 h-4 inline-block"
              src={ico_star_active}
              alt=""
            />
          </div>
          <h3 className="text-15 mt-2">{item.name}</h3>
        </div>
        <div className="mt-2 relative h-5 overflow-hidden">
          <div className="absolute left-1/2 -translate-x-1/2 group-hover:bottom-0 -bottom-6 transition-all duration-300">
            <a href="product-detail.html" className="bg-red-500">
              <div className="flex items-center justify-center font-bold text-15 text-center">
                <span className="">
                  {formatBigNumber(item.price, true)} -{" "}
                  <span className="text-sm text-red-500">
                    {item.salePercent}%
                  </span>
                </span>
              </div>
            </a>

            <button
              // onClick={() => {
              //   handleAddToCart(item._id, 1, item.name);
              //   setIsAddToCart(true);

              //   setTimeout(() => {
              //     setIsAddToCart(false);
              //   }, 1500);
              // }}
              onClick={() => setIsOpen(true)}
              className="uppercase text-xs font-medium tracking-widest cursor-pointer bg-black text-white px-1 py-0.5"
            >
              Add to cart
            </button>
          </div>
        </div>
      </li>

      {/* ---------------------------------------------------------------------------------------- */}

      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-100">
          <div className="bg-white shadow-2xl w-[350px] md:w-[620px] rounded-xl md:flex justify-between p-5 md:p-10 relative">
            <div className="flex flex-row-reverse md:flex-col md:gap-2">
              <div className="w-full h-70 md:h-80 flex items-center justify-center">
                <img
                  className="max-h-full max-w-full object-contain"
                  src={selectedImg || item.images[0]} // nếu chưa chọn thumbnail thì mặc định ảnh đầu tiên
                  alt={item.name}
                />
              </div>
              <ul className="md:flex gap-2 overflow-x-auto">
                {item.images.map((img, index) => (
                  <li key={index}>
                    <img
                      className={`w-16 h-20 object-cover cursor-pointer border ${
                        selectedImg === img
                          ? "border-black" // border đỏ cho ảnh đang chọn
                          : "border-gray-200" // border mặc định cho các ảnh khác
                      }`}
                      src={img}
                      alt={`thumb-${index}`}
                      onClick={() => setSelectedImg(img)}
                    />
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:w-[275px] mt-5 md:mt-0">
              <h2 className="font-semibold text-xl">{item.name}</h2>
              <p className="text-red-500 text-sm font-semibold mt-1">
                {formatBigNumber(item.price, true)}
              </p>
              <div className="flex items-center gap-1 mt-3">
                <img className="w-5" src={ico_check} alt="ico_check" />
                <p className="font-semibold text-sm">Còn hàng</p>
              </div>
              <div className="flex gap-3 items-end mt-5 md:mt-10">
                <p className="font-semibold text-sm ">Size:</p>
                <ul className="flex gap-3">
                  {item.attributes.Size.map((attr) => (
                    <li
                      key={attr}
                      onClick={() => setSize(attr)}
                      className={`w-10 flex justify-center rounded-md font-light border border-gray-500 transition duration-200 cursor-pointer ${
                        size === attr
                          ? "bg-gray-500 text-white"
                          : "hover:bg-gray-300"
                      }`}
                    >
                      {attr}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 flex items-end gap-3">
                <p className="font-semibold text-sm ">Số lượng:</p>
                <div className="flex items-center border border-black rounded-xl w-fit">
                  <button
                    onClick={() => handleDecrementCart()}
                    className="py-1 px-3 text-xl cursor-pointer"
                  >
                    <span>-</span>
                  </button>
                  <p className="p-1 font-semibold">{quantity}</p>
                  <button
                    onClick={() => handleIncrementCart()}
                    className="py-1 px-3 text-xl cursor-pointer"
                  >
                    <span>+</span>
                  </button>
                </div>
              </div>
              <button
                onClick={() => {
                  handleAddToCart(item._id, quantity, item.name);
                  setIsAddToCart(true);
                  setTimeout(() => {
                    setIsAddToCart(false);
                  }, 1500);
                  setIsOpen(false);
                }}
                className="bg-black border border-black text-white py-1 w-full rounded-md mt-7 font-semibold text-[15px] hover:bg-white hover:text-black transition duration-200 cursor-pointer"
              >
                ADD TO CART
              </button>
              <div className="mt-5">
                <Link to={`/${toSlug(item.name)}?id=${item._id}`}>
                  <p className="text-sm underline">Xem chi tiết sản phẩm</p>
                </Link>
                <img className="mt-5" src={img_payment} alt="img_payment" />
              </div>
            </div>

            <div
              onClick={() => setIsOpen(false)}
              className="absolute top-5 right-2 md:right-5 cursor-pointer"
            >
              <img className="w-7" src={ico_remove} alt="ico_remove" />
            </div>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------------------------------------------- */}

      <div
        className={`fixed top-20 md:top-30 -right-5 shadow-xl rounded-xl z-50 bg-white transition duration-300 ${
          isAddToCart ? "-translate-x-10" : "translate-x-full"
        }`}
      >
        <div className="bg-green-400">
          <p className="font-bold text-white text-center">THÊM THÀNH CÔNG</p>
        </div>
        <div className="flex gap-5 p-2">
          <img className="w-30 mt-2" src={item.images[0]} alt="img product" />
          <div className="flex flex-col gap-1">
            <p>
              {item.name.length > 20
                ? item.name.slice(0, 20) + "..."
                : item.name}
            </p>
            <p className="text-red-500 text-sm font-semibold">
              {formatBigNumber(item.price, true)}
            </p>
            <p className="text-sm">Size: {size}</p>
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
    </>
  );
};

export default BoxProduct;
