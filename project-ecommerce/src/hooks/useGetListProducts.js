import useSWR from "swr";
import { useEffect, useState } from "react";
import { API_GET_LIST_PRODUCT } from "../constant/apis";
import { fetchDataProducts } from "../services/product-management";
const convertToJsonObject = (data) => {
  const a = JSON.stringify(data);
  return JSON.parse(a);
};
const useGetListProducts = (dataFilter) => {
  const [dataFilterUrlParams, setDataFilterUrlParams] = useState("");
  console.log(dataFilterUrlParams,'dataFilterUrlParams');
  
  const { data, mutate, isLoading } = useSWR(
    dataFilterUrlParams ? [API_GET_LIST_PRODUCT, dataFilterUrlParams] : null,
    () => fetchDataProducts(dataFilter),
    { dedupingInterval: 60, revalidateOnFocus: false, revalidateIfStale: false }
  );
  useEffect(() => {
    if (dataFilter) {
      const urlParam = new URLSearchParams(
        convertToJsonObject(dataFilter)
      ).toString();
      setDataFilterUrlParams(urlParam);
    }
  }, [dataFilter]);
  return { data, handleGetList: mutate, isLoading };
};
export default useGetListProducts;
