import React, { useEffect, useState } from "react";
import useGetListProducts from "../../../hooks/useGetListProduct";
import BoxProduct from "../../../components/BoxProduct";

const SectionSellerProduct = () => {
  const [limit, setLimit] = useState(8);
  const { data } = useGetListProducts({
    page: 1,
    limit,
  });

  useEffect(() => {
    if (window.location.hash === "#best-seller") {
      setTimeout(() => {
        document
          .getElementById("best-seller")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, []);

  const handleLoadMore = () => {
    setLimit((prev) => prev + 8);
  };

  return (
    <>
      <section id="best-seller" className="mt-5 md:mt-15 scroll-mt-25">
        <img
          src="https://cdn.hstatic.net/files/1000178779/collection/banner-web__12__ae2dfa717ec34579973037d536f42f51.png"
          alt=""
        />
        <div className="container">
          <div className="mt-5 flex flex-col gap-5">
            <div className="w-full h-0.5 bg-black"></div>
            <h2 className="text-3xl font-bold">Best Seller</h2>
            <div className="w-full h-0.5 bg-black"></div>
          </div>

          <ul className="mt-8 md:grid md:grid-cols-2 lg:grid-cols-4 gap-7">
            {data &&
              data.products
                .filter((item) => item.salePercent >= 10)
                .map((item) => <BoxProduct key={item._id} item={item} />)}
          </ul>

          <button
            onClick={() => handleLoadMore()}
            className="bg-black rounded-md text-white p-2 cursor-pointer font-semibold hover:bg-gray-700 transition duration-300 mt-5 flex items-center justify-center mx-auto"
          >
            XEM THÊM
          </button>
        </div>
      </section>
    </>
  );
};

export default SectionSellerProduct;
