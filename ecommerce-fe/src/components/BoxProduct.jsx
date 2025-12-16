import React, { useState } from "react";
import ico_star_active from "../assets/ico_star_active.png";
import { toSlug } from "../libs/utils/toSlug";
import { formatBigNumber } from "../libs/utils/format-big-number";
import { Link, useNavigate } from "react-router-dom";
import { useAddToCart } from "../hooks/useAddToCart";

const BoxProduct = ({ item }) => {
  const { handleAddToCart } = useAddToCart();
  const [isHoveringImage, setIsHoveringImage] = useState(false);
  const [isAddToCart, setIsAddToCart] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <li className="mt-6 md:mt-0 text-center group relative bg-white rounded-xl pb-3">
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
            to={`/${toSlug(item.name)}?id=${item._id}`}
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
              onClick={() => {
                handleAddToCart(item._id, 1, item.name);
                setIsAddToCart(true);

                setTimeout(() => {
                  setIsAddToCart(false);
                }, 1500);
              }}
              className="uppercase text-xs font-medium tracking-widest cursor-pointer bg-black text-white px-1 py-0.5"
            >
              Add to cart
            </button>
          </div>
        </div>
      </li>

      <div
        className={`fixed top-20 md:top-30 -right-5 shadow-xl rounded-xl z-50 bg-white transition duration-300 ${
          isAddToCart ? "-translate-x-10" : "translate-x-full"
        }`}
      >
        <div className="bg-green-400">
          <p className="font-bold text-white text-center">THÊM THÀNH CÔNG</p>
        </div>
        <div className="flex gap-5 p-2">
          <img className="w-20 mt-2" src={item.images[0]} alt="img product" />
          <div className="flex flex-col gap-1">
            <p>
              {item.name.length > 20
                ? item.name.slice(0, 20) + "..."
                : item.name}
            </p>
            <p className="text-red-500 text-sm font-semibold">
              {formatBigNumber(item.price, true)}
            </p>
            <p className="text-sm">Số lượng: x1</p>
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
