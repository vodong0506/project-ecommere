import { API_CREATE_PRODUCT, API_DETAIL_PRODUCT, API_GET_LIST_PRODUCT, API_REMOVE_PRODUCT, API_UPDATE_PRODUCT } from "../constant/apis";
import axiosClient from "./axiosClient";

export const fetchDataProducts = async (dataFilter) => {
  const res = await axiosClient.get(API_GET_LIST_PRODUCT, {
    params: dataFilter,
  });
  return res.data;
};

export const getDetailProduct = async (id) => {
  return await axiosClient.get(API_DETAIL_PRODUCT, {
    pathParams: {
      id,
    },
  });
};


export const createProducts = async (data) => {
  const res = await axiosClient.post(API_CREATE_PRODUCT, data);
  return res.data;
};

export const updateProducts = async (data, id) => {
  const res = await axiosClient.patch(API_UPDATE_PRODUCT, data, {
    pathParams: {
      id,
    },
  });
  return res.data;
};



export const removeProduct = async ( id) => {
return await axiosClient.delete(API_REMOVE_PRODUCT, {
    pathParams: {
      id,
    },
  });

};
