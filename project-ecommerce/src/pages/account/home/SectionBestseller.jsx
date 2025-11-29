import React from "react";
import useGetListProducts from "../../../hooks/useGetListProducts";
import { BoxProduct } from "../../../components/BoxProduct";

export const SectionBestseller = () => {
  const { data } = useGetListProducts({ limit: 10, page: 1, sale: "true" });
  console.log(data, "data");

  return (
    <section className="mt-9 lg:mt-24 pt-16 pb-8 bg-gray">
      <div className="container">
        <div className="lg:flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-bold">Bestseller</h2>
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

        <ul className="mt-8 lg:grid grid-cols-4 gap-7">
          {data &&
            data.products.length > 0 &&
            data.products.map((item) => (
              <BoxProduct key={item._id} item={item} />
            ))}
        </ul>
      </div>
    </section>
  );
};
