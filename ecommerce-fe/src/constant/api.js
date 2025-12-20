//Auth
export const API_REGISTER = "/auth/register";
export const API_LOGIN = "/auth/login";

// Category
export const API_CREATE_CATEGORY = "/categories";
export const API_GET_LIST_CATEGORY = "/categories";
export const API_REMOVE_CATEGORY = "/categories/:id";
export const API_DETAIL_CATEGORY = "/categories/:id";
export const API_UPDATE_CATEGORY = "/categories";
export const API_GET_PRODUCT_BY_CATEGORY = "/products/category/:categoryId";

// Product
export const API_GET_LIST_PRODUCT = "/products";
export const API_CREATE_PRODUCT = "/products";
export const API_REMOVE_PRODUCT = "/products/:id";
export const API_DETAIL_PRODUCT = "/products/:id";
export const API_UPDATE_PRODUCT = "/products";

// Cart
export const API_ADD_TO_CARD = "/cart/add";
export const API_GET_CARTS = "/cart";
export const API_REMOVE_CART_ITEM = "/cart/remove/:productId";
export const API_UPDATE_CART = "/cart/update";

//Order
export const API_CHECKOUT_ORDER = "/orders";
export const API_GET_USER_ORDERS = "/orders";
export const API_DETAIL_ORDER = "/orders/:id";
