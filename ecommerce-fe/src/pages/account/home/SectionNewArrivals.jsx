import React, { useState } from "react";
import useGetListProducts from "../../../hooks/useGetListProduct";
import BoxProduct from "../../../components/BoxProduct";

const SectionNewArrivals = () => {
  const numberLimit = 8;
  const [limit, setLimit] = useState(numberLimit);
  const { data } = useGetListProducts({
    limit: limit,
    page: 1,
    order: "desc",
    sortBy: "createdAt",
  });

  const handleLoadMore = () => {
    setLimit((prev) => prev + numberLimit);
  };
  return (
    <section className="pt-16 pb-8 bg-gray-100">
      <div className="container">
        <div className="lg:flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-bold">New Arrivals</h2>
            <p className="mt-2 text-lightGray">
              Experience the best products at our store!
            </p>
          </div>
          <a
            href="#none"
            className="mt-6 lg:mt-0 h-9 border border-black px-7 inline-flex items-center font-semibold text-black rounded-full text-[15px] hover:bg-black hover:text-white transition-all duration-300"
          >
            View All
          </a>
        </div>
        <ul className="mt-8 md:grid md:grid-cols-2 lg:grid-cols-4 gap-7">
          {data &&
            data.products.length > 0 &&
            data.products.map((item) => (
              <BoxProduct key={item._id} item={item} />
            ))}
        </ul>
      </div>

      <button
        onClick={() => handleLoadMore()}
        className="bg-black text-white p-2 cursor-pointer font-semibold hover:bg-gray-700 transition duration-300 mt-10 flex items-center justify-center mx-auto"
      >
        XEM THÊM
      </button>
    </section>
  );
};

export default SectionNewArrivals;
