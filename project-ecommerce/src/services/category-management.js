import {
  API_CREATE_CATEGORY,
  API_DETAIL_CATEGORY,
  API_GET_LIST_CATEGORY,
  API_GET_PRODUCT_BY_CATEGORY,
  API_REMOVE_CATEGORY,
  API_UPDATE_CATEGORY,
} from "../constant/apis";
import axiosClient from "./axiosClient";

export const createCategories = async (data) => {
  return await axiosClient.post(API_CREATE_CATEGORY, data);
};

export const fetchCategories = async (params) => {
  console.log(params, "params");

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

export const getDetailCategories = async (id) => {
  return await axiosClient.get(API_DETAIL_CATEGORY, {
    pathParams: {
      id,
    },
  });
};
export const updateCategories = async (id) => {
  return await axiosClient.put(`${API_UPDATE_CATEGORY}/${id}`);
};

export const getProductsByCategory = async (categoryId) => {
  return await axiosClient.get(API_GET_PRODUCT_BY_CATEGORY, {
    pathParams: {
      categoryId,
    },
  });
};
