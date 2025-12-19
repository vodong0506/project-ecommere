import useGetListProducts from "../../../hooks/useGetListProduct";
import BoxProduct from "../../../components/BoxProduct";
import { useNavigate } from "react-router-dom";

const SectionNewArrivals = () => {
  const navigate = useNavigate();

  const { data } = useGetListProducts({
    limit: 8,
    page: 1,
    order: "desc",
    sortBy: "createdAt",
  });

  return (
    <section className="pt-16 pb-8 bg-gray-100">
      <div className="container mb-15">
        <div className="lg:flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-bold">New Arrivals</h2>
            <p className="mt-2 text-lightGray">
              Experience the best products at our store!
            </p>
          </div>
          <button
            onClick={() => navigate("/products#new-arrivals")}
            className="mt-6 cursor-pointer bg-white lg:mt-0 h-9 border border-black px-7 inline-flex items-center font-semibold text-black rounded-full text-[15px] hover:bg-black hover:text-white transition-all duration-300"
          >
            View All
          </button>
        </div>
        <ul className="mt-8 md:grid md:grid-cols-2 lg:grid-cols-4 gap-7">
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

export default SectionNewArrivals;
