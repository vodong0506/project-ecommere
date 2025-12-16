import React from "react";
import useGetListCategory from "../../../hooks/useGetListCategory";

export const SectionFeaturedCategories = () => {
  const { data } = useGetListCategory({ limit: 10, page: 1 });
  return (
    <section className="py-6 flex flex-col gap-10">
      <div className="hidden lg:block">
        {data &&
          data.data
            .slice(0, 4)
            .map(({ image, name, description, _id }, index) => (
              <div key={_id} className="container mb-6">
                <div className="lg:flex items-center justify-between gap-10">
                  {index % 2 === 0 ? (
                    <>
                      <div className="lg:w-1/2">
                        <p className="text-[14px] uppercase">{name}</p>
                        <h2 className="text-xl lg:text-2xl font-semibold py-4 lg:py-6 leading-[1.4] whitespace-pre-line">
                          {description}
                        </h2>
                        <a
                          href="#none"
                          className="h-9 border border-black px-7 inline-flex items-center font-semibold text-black rounded-full text-[15px] hover:bg-black hover:text-white transition-all duration-300"
                        >
                          Khám phá
                        </a>
                      </div>
                      <div className="lg:w-1/2 rounded-2xl overflow-hidden mt-6 lg:mt-0 flex justify-center">
                        <img className="image" src={image} alt="" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="lg:w-1/2 rounded-2xl overflow-hidden mt-6 lg:mt-0 flex justify-center">
                        <img className="image" src={image} alt="" />
                      </div>
                      <div className="lg:w-1/2 pt-4">
                        <p className="text-[14px] uppercase">{name}</p>
                        <h2 className="text-xl lg:text-2xl font-semibold py-5 lg:py-5 leading-[1.4] whitespace-pre-line">
                          {description}
                        </h2>
                        <a
                          href="#none"
                          className="h-9 border border-black px-7 inline-flex items-center font-semibold text-black rounded-full text-[15px] hover:bg-black hover:text-white transition-all duration-300"
                        >
                          Khám phá
                        </a>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
      </div>
      <div className="block lg:hidden">
        {data &&
          data.data.slice(0, 4).map(({ image, name, description, _id }) => (
            <div key={_id} className="container mb-15">
              <div className="lg:flex items-center justify-between gap-10">
                <div className="lg:w-1/2">
                  <p className="text-[14px] uppercase">{name}</p>
                  <h2 className="text-md lg:text-2xl font-semibold py-4 lg:py-6 leading-[1.4] whitespace-pre-line">
                    {description}
                  </h2>
                  <a
                    href="#none"
                    className="h-9 border border-black px-7 inline-flex items-center font-semibold text-black rounded-full text-[15px] hover:bg-black hover:text-white transition-all duration-300"
                  >
                    Khám phá
                  </a>
                </div>
                <div className="lg:w-1/2 rounded-2xl overflow-hidden mt-6 lg:mt-0 flex justify-center">
                  <img className="image" src={image} alt="" />
                </div>
              </div>
            </div>
          ))}
      </div>
    </section>
  );
};
