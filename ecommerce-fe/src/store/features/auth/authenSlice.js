import { createSlice } from "@reduxjs/toolkit";

//  Khi app khởi chạy, Redux sẽ kiểm tra localStorage để lấy thông tin người dùng đã đăng nhập trước đó.
const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  accessToken: localStorage.getItem("accessToken") || null,
};

const authSlice = createSlice({
  // - Tên của slice này là "auth" — dùng để định danh trong Redux store.
  name: "auth",
  initialState,
  // Đây là nơi định nghĩa các hành động (actions) có thể thay đổi state.
  reducers: {
    doLogin: (state, action) => {
      const { user, access_token } = action.payload; // - action.payload là dữ liệu trả về từ API login
      state.user = user;
      state.accessToken = access_token;
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("accessToken", access_token);
    },
    doLogout: (state) => {
      state.user = null;
      state.accessToken = null;
      localStorage.removeItem("user");
      localStorage.removeItem("accessToken");
    },
  },
});

export const { doLogin, doLogout } = authSlice.actions;
export default authSlice.reducer;
