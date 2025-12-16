import {
  API_ADD_TO_CARD,
  API_GET_CARTS,
  API_REMOVE_CART_ITEM,
  API_UPDATE_CART,
} from "../constant/api";
import axiosClient from "./axiosClient";

export const addToCart = async (productId, quantity = 1) => {
  return await axiosClient.post(API_ADD_TO_CARD, {
    productId,
    quantity,
  });
};

export const getCarts = async () => {
  return await axiosClient.get(API_GET_CARTS);
};

export const deleteCartItem = async (productId) => {
  return axiosClient.delete(`${API_REMOVE_CART_ITEM}`, {
    pathParams: {
      productId: productId,
    },
  });
};

export const updateCart = async (productId, quantity) => {
  return axiosClient.patch(API_UPDATE_CART, {
    productId,
    quantity,
  });
};
