import {
  API_CHECKOUT_ORDER,
  API_DETAIL_ORDER,
  API_GET_USER_ORDERS,
} from "../constant/api";
import axiosClient from "./axiosClient";

export const checkoutOrder = async (orderData) => {
  return await axiosClient.post(API_CHECKOUT_ORDER, orderData);
};

export const getUserOrders = async () => {
  return await axiosClient.get(API_GET_USER_ORDERS);
};

export const detailOrder = async (id) => {
  return await axiosClient.get(API_DETAIL_ORDER, {
    pathParams: {
      id,
    },
  });
};
