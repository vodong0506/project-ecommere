import useSWR from "swr";
import { API_GET_PRODUCT_BY_CATEGORY } from "../constant/apis";
import { getProductsByCategory } from "../services/category-management";

const useGetProductsByCategory = (categoryId) => {
  const { data, mutate, isLoading } = useSWR(
    categoryId ? [API_GET_PRODUCT_BY_CATEGORY, categoryId] : null,
    () => getProductsByCategory(categoryId),
    { dedupingInterval: 1000 }
  );

  return { productsByCategory: data?.data, mutate, isLoading };
};
export default useGetProductsByCategory;
