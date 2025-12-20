import React, { useState } from "react";
import useGetListCategory from "../../../hooks/useGetListCategory";
import { Link, useNavigate } from "react-router-dom";
import { toSlug } from "../../../libs/utils/toSlug";

export const SectionOurCategories = () => {
  const numberLimit = 3;
  const [limit, setLimit] = useState(numberLimit);
  const { data } = useGetListCategory({ limit: limit, page: 1 });
  const navigate = useNavigate();
  // console.log(data, "datadatadata");
  const handleLoadMore = () => {
    setLimit((prev) => prev + numberLimit);
  };

  return (
    <>
      <section className="lg:mt-10">
        <div className="container">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold">Our Categories</h2>
            <Link
              to="/products#category"
              className="mt-6 lg:mt-0 h-9 border border-black px-7 inline-flex items-center font-semibold text-black rounded-full"
            >
              View All
            </Link>
          </div>

          <ul className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 cursor-pointer">
            {data &&
              data?.data.map((item, index) => (
                <li
                  key={index}
                  onClick={() => navigate(`/products#${toSlug(item.name)}`)}
                  className="rounded-[20px] overflow-hidden relative group"
                >
                  <img
                    className="image scale-100 group-hover:scale-95 group-hover:rounded-[20px] transition-all duration-300"
                    src={item.image}
                    alt=""
                  />
                  <button className="absolute group-hover:bottom-10 left-1/2 -translate-x-1/2 -bottom-10 mt-8 h-9 bg-white px-7 inline-flex items-center font-semibold text-black rounded-full text-[15px] hover:bg-black hover:text-white transition-all duration-300">
                    {item.name}
                  </button>
                </li>
              ))}
          </ul>

          <button
            onClick={() => handleLoadMore()}
            className="bg-black rounded-md text-white p-2 cursor-pointer font-semibold hover:bg-gray-700 transition duration-300 mt-10 flex items-center justify-center mx-auto"
          >
            XEM THÊM
          </button>
        </div>
      </section>
    </>
  );
};
