import React from "react";
import useSWR from "swr";
import { API_DETAIL_PRODUCT } from "../constant/api";
import { getDetailProduct } from "./product-management";

const useGetDetailProduct = (id) => {
  const { data, mutate, isLoadding } = useSWR(
    id ? API_DETAIL_PRODUCT : null,
    () => getDetailProduct(id),
    { dedupingInterval: 1000 }
  );
  return { detailProduct: data?.data, mutate, isLoadding };
};

export default useGetDetailProduct;
