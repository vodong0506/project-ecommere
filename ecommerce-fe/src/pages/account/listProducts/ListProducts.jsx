import React, { useEffect, useState } from "react";
import SectionBannerProduct from "./SectionBannerProduct";
import SectionListCaterory from "./SectionListCaterory";
import SectionNewProduct from "./SectionNewProduct";
import SectionSellerProduct from "./SectionSellerProduct";
import SectionProductByCategory from "./SectionProductByCategory";
import { useLocation } from "react-router-dom";
import rollup from "../../../assets/rollup.png";

const ListProducts = () => {
  const location = useLocation();
  const [showRollUp, setShowRollUp] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight) {
        setShowRollUp(true);
      } else {
        setShowRollUp(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleRollUp = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");

      // Hàm để scroll đến element
      const scrollToElement = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
          return true;
        }
        return false;
      };

      // Thử scroll ngay lập tức
      if (scrollToElement()) {
        return;
      }

      // Nếu chưa tìm thấy, đợi một chút rồi thử lại (để chờ data load và DOM render)
      const timeoutId = setTimeout(() => {
        scrollToElement();
      }, 500);

      return () => clearTimeout(timeoutId);
    }
  }, [location]);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0 });
    }
  }, [location.pathname, location]);

  return (
    <>
      <div>
        <SectionBannerProduct />
        <SectionListCaterory />
        <SectionNewProduct />
        <SectionSellerProduct />
        <SectionProductByCategory />

        {/* ICON ROLL UP */}
        {showRollUp && (
          <div
            onClick={handleRollUp}
            className="fixed bottom-10 right-10 rounded-full w-fit cursor-pointer z-50 group"
          >
            <img className="w-10" src={rollup} alt="icon rollup" />
          </div>
        )}
      </div>
    </>
  );
};

export default ListProducts;
