import React from "react";
import ico_freeship from "../../../assets/ico_freeship.svg";
import ico_quality from "../../../assets/ico_quality.svg";
import ico_return from "../../../assets/ico_return.svg";
import ico_support from "../../../assets/ico_support.svg";

const SectionServices = () => {
  return (
    <>
      <section className="container">
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-5 items-center py-14">
          <li className="flex items-center lg:justify-center lg:flex-1 gap-[15px]">
            <img src={ico_freeship} alt="ico_freeship" />
            <span className="text-sm lg:text-base font-semibold">
              Free Shipping Over $50
            </span>
          </li>

          <li className="flex items-center lg:justify-center lg:flex-1 gap-[15px]">
            <img src={ico_quality} alt="ico_quality" />
            <span className="text-sm lg:text-base font-semibold">
              Quality Assurance
            </span>
          </li>

          <li className="flex items-center lg:justify-center lg:flex-1 gap-[15px]">
            <img src={ico_return} alt="ico_return" />
            <span className="text-sm lg:text-base font-semibold">
              Return within 14 days
            </span>
          </li>

          <li className="flex items-center lg:justify-center lg:flex-1 gap-[15px]">
            <img src={ico_support} alt="ico_support" />
            <span className="text-sm lg:text-base font-semibold">
              Support 24/7
            </span>
          </li>
        </ul>
      </section>
    </>
  );
};

export default SectionServices;
