import { API_GET_LIST_PRODUCT } from "../constant/api";
import axiosClient from "./axiosClient";

export const fetchDataProducts = async (dataFilter) => {
  const res = await axiosClient.get(API_GET_LIST_PRODUCT, {
    params: dataFilter,
  });
  return res.data;
};
