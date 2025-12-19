import React, { useEffect } from "react";
import useGetListCategory from "../../../hooks/useGetListCategory";

const SectionListCaterory = () => {
  const data = useGetListCategory();

  const toId = (text) =>
    text
      .toLowerCase()
      .normalize("NFD") // tách dấu
      .replace(/[\u0300-\u036f]/g, "") // xoá dấu
      .replace(/\s+/g, "-") // space → -
      .replace(/[^a-z0-9-]/g, "");

  const handleScrollToCategory = (name) => {
    const id = toId(name);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    if (window.location.hash === "#category") {
      setTimeout(() => {
        document
          .getElementById("category")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, []);

  useEffect(() => {
    if (window.location.hash === "#category") {
      const timer = setTimeout(() => {
        const el = document.getElementById("category");
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 500); // đợi component + data render xong

      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <>
      <section id="category" className="container mt-5 md:mt-15 scroll-mt-50">
        <ul className="flex flex-nowrap w-full overflow-x-auto scroll-smooth gap-5 md:gap-10 py-5">
          {data &&
            data?.data?.data.map((item) => (
              <li
                key={item._id}
                onClick={() => handleScrollToCategory(item.name)}
                className="flex shrink-0 items-center flex-col gap-3 md:gap-5 group"
              >
                <div>
                  <img
                    className="w-40 md:w-60 lg:w-90 rounded-xl transition-all duration-300 cursor-pointer group-hover:-translate-y-3"
                    src={item.image}
                    alt=""
                  />
                </div>
                <div>
                  <h3 className="md:text-xl font-semibol transition-all duration-200 group-hover:text-orange-500 group-hover:-translate-y-3">
                    {item.name}
                  </h3>
                </div>
              </li>
            ))}
        </ul>
      </section>
    </>
  );
};

export default SectionListCaterory;
