import React from "react";
import useGetListProducts from "../../../hooks/useGetListProduct";
import BoxProduct from "../../../components/BoxProduct";
import { useNavigate } from "react-router-dom";
import { toSlug } from "../../../libs/utils/toSlug";

export const SectionFeaturedCategories = () => {
  const { data } = useGetListProducts({ limit: 100, page: 1 });
  const navigate = useNavigate();

  const featuredCategories = React.useMemo(() => {
    if (!data?.products) return [];

    const map = {};

    data.products.forEach((product) => {
      const cat = product.categoryId?._id;
      if (!cat) return;

      if (!map[cat]) {
        map[cat] = {
          category: product.categoryId,
          products: [],
        };
      }

      map[cat].products.push(product);
    });

    // sort sản phẩm trong từng category theo mới nhất
    Object.values(map).forEach((group) => {
      group.products.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    });

    return Object.values(map).slice(0, 4); // lấy 4 category đầu
  }, [data]);

  return (
    <section className="py-6 flex flex-col gap-10">
      {/* DESKTOP */}
      <div className="hidden lg:block">
        {featuredCategories.map((group, index) => (
          <div key={group.category._id} className="container mb-10">
            <div className="flex items-center justify-between gap-10">
              {index % 2 === 0 ? (
                <>
                  {/* TEXT + PRODUCT */}
                  <div className="w-1/2 ">
                    <p className="text-[14px] uppercase">
                      {group.category.name}
                    </p>

                    <h2 className="text-2xl font-semibold py-5 leading-[1.4]">
                      {group.category.description}
                    </h2>

                    <button
                      onClick={() =>
                        navigate(`/products#${toSlug(group.category.name)}`)
                      }
                      className="h-9 border cursor-pointer border-black px-7 inline-flex items-center font-semibold rounded-full text-[15px] hover:bg-black hover:text-white transition"
                    >
                      Khám phá
                    </button>

                    <ul className="grid grid-cols-2 gap-5 mt-6">
                      {group.products.slice(0, 2).map((item) => (
                        <BoxProduct key={item._id} item={item} />
                      ))}
                    </ul>
                  </div>

                  {/* IMAGE */}
                  <div className="w-1/2 rounded-2xl overflow-hidden flex justify-center">
                    <img src={group.category.image} alt="" />
                  </div>
                </>
              ) : (
                <>
                  {/* IMAGE */}
                  <div className="w-1/2 rounded-2xl overflow-hidden flex justify-center">
                    <img src={group.category.image} alt="" />
                  </div>

                  {/* TEXT + PRODUCT */}
                  <div className="w-1/2">
                    <p className="text-[14px] uppercase">
                      {group.category.name}
                    </p>

                    <h2 className="text-2xl font-semibold py-5 leading-[1.4]">
                      {group.category.description}
                    </h2>

                    <button
                      onClick={() =>
                        navigate(`/products#${toSlug(group.category.name)}`)
                      }
                      className="h-9 border cursor-pointer border-black px-7 inline-flex items-center font-semibold rounded-full text-[15px] hover:bg-black hover:text-white transition"
                    >
                      Khám phá
                    </button>

                    <ul className="grid grid-cols-2 gap-5 mt-6">
                      {group.products.slice(0, 2).map((item) => (
                        <BoxProduct key={item._id} item={item} />
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* MOBILE */}
      <div className="block lg:hidden">
        {featuredCategories.map((group) => (
          <div key={group.category._id} className="container mb-15">
            <p className="text-[14px] uppercase">{group.category.name}</p>

            <h2 className="text-lg font-semibold py-4 leading-[1.4]">
              {group.category.description}
            </h2>

            <button
              onClick={() =>
                navigate(`/products#${toSlug(group.category.name)}`)
              }
              className="h-9 border cursor-pointer border-black px-7 inline-flex items-center font-semibold rounded-full text-[15px] hover:bg-black hover:text-white transition"
            >
              Khám phá
            </button>

            <div className="rounded-2xl overflow-hidden mt-5">
              <img src={group.category.image} alt="" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
