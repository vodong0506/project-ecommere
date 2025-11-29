import { API_CHECKOUT_ORDER } from "../constant/apis";
import axiosClient from "./axiosClient";

export const checkoutOrder  = async (orderData) => {
 return await axiosClient.post(API_CHECKOUT_ORDER,orderData);
};
