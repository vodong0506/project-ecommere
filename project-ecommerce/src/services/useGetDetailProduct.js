import useSWR from "swr";

import { API_DETAIL_PRODUCT } from "../constant/apis";
import { getDetailProduct } from "./product-management";

const useGetDetailProduct = (id) => {
  const { data, mutate, isLoading } = useSWR(
    id ? [API_DETAIL_PRODUCT, id] : null,
    () => getDetailProduct(id),
    { dedupingInterval: 1000 }
  );

  return { detailProduct: data?.data, mutate, isLoading };
};
export default useGetDetailProduct;
