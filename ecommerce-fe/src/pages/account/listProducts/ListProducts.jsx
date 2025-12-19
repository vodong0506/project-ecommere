import React, { useEffect } from "react";
import SectionBannerProduct from "./SectionBannerProduct";
import SectionListCaterory from "./SectionListCaterory";
import SectionNewProduct from "./SectionNewProduct";
import SectionSellerProduct from "./SectionSellerProduct";
import SectionProductByCategory from "./SectionProductByCategory";

const ListProducts = () => {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []); // chạy 1 lần khi component mount

  return (
    <>
      <div>
        <SectionBannerProduct />
        <SectionListCaterory />
        <SectionNewProduct />
        <SectionSellerProduct />
        <SectionProductByCategory />
      </div>
    </>
  );
};

export default ListProducts;
