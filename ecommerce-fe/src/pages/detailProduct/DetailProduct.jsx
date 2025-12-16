import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Backdrop, CircularProgress } from "@mui/material";
import ico_star_active from "../../assets/ico_star_active.png";
import useGetDetailProduct from "../../services/useGetDetailProduct";
import { useAddToCart } from "../../hooks/useAddToCart";
import useGetProductsByCategory from "../../hooks/useGetProductsByCategory";
import { formatBigNumber } from "../../libs/utils/format-big-number";
import { BoxProduct } from "../../components/BoxProduct";

const DetailProduct = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const { detailProduct } = useGetDetailProduct(id);
  const { handleAddToCart } = useAddToCart();
  const { productsByCategory } = useGetProductsByCategory(
    detailProduct?.categoryId._id
  );
  const [selectedImg, setSelectedImg] = useState("");

  const handleChangeImg = (url) => {
    setSelectedImg(url);
  };
  return detailProduct ? (
    <div className="container">
      <ul className="flex gap-2 items-center py-4">
        <li>
          <Link className="text-sm" to={"/"}>
            Home /{" "}
          </Link>
        </li>
        <li>
          <Link className="text-sm" to={""}>
            {detailProduct.categoryId.name} /{" "}
          </Link>
        </li>
        <li>
          <Link className="text-sm">{detailProduct.name}</Link>
        </li>
      </ul>
      <div className="lg:grid grid-cols-5 gap-7 mt-4">
        <div className="col-span-3 flex gap-3">
          <ul className="flex flex-col gap-4">
            {detailProduct.images.map((url) => (
              <li
                key={url}
                className={`${
                  (selectedImg ? selectedImg : detailProduct.images[0]) === url
                    ? "border-black border "
                    : ""
                } w-[82px] cursor-pointer p-2 rounded-md hover:border-black transition-all`}
                onClick={() => handleChangeImg(url)}
              >
                <img className="image" src={url} />
              </li>
            ))}
          </ul>
          <div className="overflow-hidden">
            <div className="rounded-xl overflow-hidden">
              <img
                className="image"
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
                src={ico_star_active}
                alt="ico_eye"
              />
              <span className="font-medium text-sm">35 Đang xem</span>
            </p>

            <p className="flex items-center gap-2 mt-6">
              <img
                className="w-5 block"
                src={ico_star_active}
                alt="ico_checked"
              />{" "}
              <span className="text-green font-medium text-sm">Còn hàng</span>
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center w-max relative">
                <button
                  type="button"
                  className="text-lg block text-[0px] absolute left-4"
                >
                  <span className="text-2xl leading-6">-</span>
                </button>
                <input
                  type="text"
                  className="w-[120px] h-[50px] border px-10 border-gray rounded-full text-center"
                  value="1"
                />
                <button
                  type="button"
                  className="text-lg block text-[0px] absolute right-4"
                >
                  <span className="text-2xl leading-6">+</span>
                </button>
              </div>

              <button
                onClick={() => handleAddToCart(id, 1, detailProduct.name)}
                className="h-[50px] bg-black text-white font-semibold text-sm px-4 flex-1 rounded-full hover:bg hover:bg-white border hover:border-black hover:text-black transition-all"
              >
                Add To Cart
              </button>
              <button
                type="button"
                className="p-4 bg-white border border-[#e6e6e6] rounded-full"
              >
                <img className="w-4" src={ico_star_active} alt="ico_heart" />
              </button>
            </div>

            <ul className="flex items-center gap-4 mt-6">
              <li>
                <button
                  type="button"
                  className="flex items-center gap-4 text-sm font-medium"
                >
                  <img className="w-4" src={ico_star_active} alt="ico_reload" />
                  Compare
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="flex items-center gap-4 text-sm font-medium"
                >
                  <img
                    className="w-4"
                    src={ico_star_active}
                    alt="ico_question"
                  />
                  Question
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="flex items-center gap-4 text-sm font-medium"
                >
                  <img
                    className="w-4"
                    src={ico_star_active}
                    alt="ico_shipping"
                  />
                  Shipping info
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="flex items-center gap-4 text-sm font-medium"
                >
                  <img className="w-4" src={ico_star_active} alt="ico_share" />
                  Share
                </button>
              </li>
            </ul>

            <div className="flex items-center mt-6 mb-6 pt-6 pb-6 border-t border-b border-b-gray border-t-gray">
              <div>
                <img
                  className="block w-9"
                  src={ico_star_active}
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
                <img src={ico_star_active} className="w-6 block" alt="" />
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
              <img
                className="block mt-3"
                src={ico_star_active}
                alt="icon paymen"
              />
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
        <ul className="mt-8 lg:grid grid-cols-4 gap-7">
          {productsByCategory &&
            productsByCategory.map((item) => (
              <BoxProduct key={item._id} item={item} />
            ))}
        </ul>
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
