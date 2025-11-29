import useSWR from "swr";
import { useEffect, useState } from "react";
import { API_GET_LIST_CATEGORY } from "../constant/apis";
import { fetchCategories } from "../services/category-management";
const convertToJsonObject = (data) => {
  const a = JSON.stringify(data);
  return JSON.parse(a);
};
const useGetListCategory = (dataFilter) => {
    console.log(dataFilter,'dataFilter');
    
  const [dataFilterUrlParams, setDataFilterUrlParams] = useState("");
  const { data, mutate, isLoading } = useSWR(
    // dataFilterUrlParams ? [API_GET_LIST_CATEGORY, dataFilterUrlParams] : null,
    "API_GET_LIST_CATEGORY",
    () => fetchCategories(dataFilter),
    { dedupingInterval: 60, revalidateOnFocus: false, revalidateIfStale: false }
  );
  //   useEffect(() => {
  //     if (dataFilter) {
  //       const urlParam = new URLSearchParams(
  //         convertToJsonObject(dataFilter)
  //       ).toString();
  //       setDataFilterUrlParams(urlParam);
  //     }
  //   }, [dataFilter]);
  return { data, handleGetList: mutate, isLoading };
};
export default useGetListCategory;
