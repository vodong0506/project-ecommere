import React, { useEffect, useState } from "react";
import SectionBanner from "./SectionBanner";
import SectionServices from "./SectionServices";
import { SectionOurCategories } from "./SectionOurCategories";
import SectionBestseller from "./SectionBestseller";
import SectionNewArrivals from "./SectionNewArrivals";
import { SectionFeaturedCategories } from "./SectionFeaturedCategories";
import rollup from "../../../assets/rollup.png";

const Home = () => {
  const [showRollUp, setShowRollUp] = useState(false);

  // LẮNG NGHE SCROLL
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
    window.scrollTo({ top: 0 });
  }, []); // chạy 1 lần khi component mount

  return (
    <>
      <div>
        <SectionBanner />
        <SectionServices />
        <SectionOurCategories />
        <SectionBestseller />
        <SectionFeaturedCategories />
        <SectionNewArrivals />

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

export default Home;
