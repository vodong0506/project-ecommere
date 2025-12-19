import React, { useMemo } from "react";
import useGetListProducts from "../../../hooks/useGetListProduct";
import BoxProduct from "../../../components/BoxProduct";
import { toSlug } from "../../../libs/utils/toSlug";

const SectionProductByCategory = () => {
  const { data } = useGetListProducts({
    page: 1,
    limit: 100, // lấy nhiều để xử lý phía FE
  });

  // Group products theo category
  const groupedProducts = useMemo(() => {
    if (!data?.products) return {};

    return data.products.reduce((acc, product) => {
      const categoryName = product.categoryId?.name || "Khác";
      if (!acc[categoryName]) acc[categoryName] = [];
      acc[categoryName].push(product);
      return acc;
    }, {});
  }, [data]);

  return (
    <section className="mt-5 md:mt-15">
      <div>
        <img
          src="https://thieuhoa.com.vn/wp-content/uploads/2025/12/tatca-sanpham.webp"
          alt="img all product"
        />
      </div>

      {Object.entries(groupedProducts).map(
        ([categoryName, products], index) => {
          return (
            <div
              key={categoryName}
              id={toSlug(categoryName)}
              className={`mt-5 container ${
                index !== 0 ? "mt-15" : ""
              } scroll-mt-25`}
            >
              {/* Title */}
              <div className="flex flex-col gap-5">
                <div className="w-full h-0.5 bg-black"></div>
                <h2 className="text-3xl font-bold">{categoryName}</h2>
                <div className="w-full h-0.5 bg-black"></div>
              </div>

              {/* Products */}
              <ul className="grid md:grid-cols-2 lg:grid-cols-4 gap-7 mt-6 list-none">
                {products.map((item) => (
                  <BoxProduct key={item._id} item={item} />
                ))}
              </ul>
            </div>
          );
        }
      )}
    </section>
  );
};

export default SectionProductByCategory;
