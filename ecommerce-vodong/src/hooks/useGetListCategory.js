import useSWR from "swr";
import { API_GET_LIST_CATEGORY } from "../constant/api";
import { fetchCategories } from "../services/category-management";

// const convertToJsonObject = (data) => {
//   const a = JSON.stringify(data);
//   return JSON.parse(a);
// };

const useGetListCategory = (dataFilter) => {
  console.log(dataFilter);
  const { data, mutate, isLoading } = useSWR(
    [API_GET_LIST_CATEGORY, dataFilter],
    () => fetchCategories(dataFilter),
    { dedupingInterval: 60, revalidateOnFocus: false, revalidateIfStale: false }
  );
  return { data, handleGetList: mutate, isLoading };
};
export default useGetListCategory;
