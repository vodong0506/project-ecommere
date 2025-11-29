import {
  API_CREATE_CATEGORY,
  API_GET_LIST_CATEGORY,
  API_REMOVE_CATEGORY,
} from "../constant/api";
import axiosClient from "./axiosClient";

export const createCategories = async (data) => {
  return await axiosClient.post(API_CREATE_CATEGORY, data);
};

export const fetchCategories = async (params) => {
  console.log(params);
  const res = await axiosClient.get(API_GET_LIST_CATEGORY, {
    params,
  });
  return res.data;
};

export const removeCategories = async (id) => {
  return await axiosClient.delete(API_REMOVE_CATEGORY, {
    pathParams: {
      id,
    },
  });
};
