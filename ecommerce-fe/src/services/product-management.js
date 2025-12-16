import {
  API_CREATE_PRODUCT,
  API_DETAIL_PRODUCT,
  API_GET_LIST_PRODUCT,
  API_REMOVE_PRODUCT,
  API_UPDATE_PRODUCT,
} from "../constant/api";
import axiosClient from "./axiosClient";

export const fetchDataProducts = async (dataFilter) => {
  const res = await axiosClient.get(API_GET_LIST_PRODUCT, {
    params: dataFilter,
  });
  return res.data;
};

export const createProducts = async (data) => {
  const res = await axiosClient.post(API_CREATE_PRODUCT, data);
  return res;
};

export const removeProducts = async (id) => {
  return await axiosClient.delete(API_REMOVE_PRODUCT, {
    pathParams: {
      id,
    },
  });
};

export const getDetailProduct = async (id) => {
  return await axiosClient.get(API_DETAIL_PRODUCT, {
    pathParams: {
      id,
    },
  });
};

export const updateProduct = async (id, data) => {
  const res = await axiosClient.put(`${API_UPDATE_PRODUCT}/${id}`, data);
  return res.data;
};
