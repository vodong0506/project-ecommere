import React from "react";
import banner from "../../../assets/banner-1_sysmlz.webp";
import { useNavigate } from "react-router-dom";

const SectionBanner = () => {
  const navigate = useNavigate();
  return (
    <>
      <section className="relative overflow-hidden mt-16">
        <img className="animate-zoomIn" src={banner} alt="banner" />
        <div className="absolute w-full top-1/2 left-1/2 md:left-1/4 -translate-x-1/2 -translate-y-1/2 text-center">
          <h2 className="text-xl lg:text-4xl font-bold text-white lg:leading-10 animate-slideInLeft">
            Harmony in Design: <br />
            Blending Form and Function
          </h2>
          <button
            onClick={() => navigate("/products")}
            style={{ animationDelay: "0.3s" }}
            className="animate-slideInLeft mt-4 lg:mt-8 h-9 border border-white px-7 inline-flex items-center font-semibold text-white rounded-full text-[15px] hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
          >
            <p>Shop now</p>
          </button>
        </div>
      </section>
    </>
  );
};

export default SectionBanner;
