import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import icon_eye from "../assets/ico_eye.png";
// import axios from "axios";
import { API_LOGIN } from "../constant/api";
import axiosClient from "../services/axiosClient";
import done from "../assets/done.gif";
import icon_loadding from "../assets/icon_loadding.gif";
import { useDispatch } from "react-redux";
import { doLogin } from "../store/features/auth/authenSlice";

const Login = () => {
  const [isShow, setIsShow] = useState(false);
  const [formLogin, setFormLogin] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const [error, setErrro] = useState("");
  const [isSuccessLogin, setIsSuccessLogin] = useState(false);
  const [isLoadding, setIsLoadding] = useState(false);
  const [userRole, setUserRole] = useState("USER");
  const dispash = useDispatch();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []); // chạy 1 lần khi component mount

  const handleShowPassword = () => {
    setIsShow(!isShow);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormLogin({
      ...formLogin,
      [name]: value,
    });
  };

  const handleSubmitLogin = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formLogin.email.trim() || !formLogin.password.trim()) {
      setErrro("Khong duoc de trong thong tin!");
      return;
    }
    if (!emailRegex.test(formLogin.email)) {
      setErrro("Email khong hop le!");
      return;
    }
    setIsLoadding(true);
    try {
      const res = await axiosClient.post(API_LOGIN, formLogin);
      if (res.status === 200) {
        dispash(doLogin(res.data));
        const roleUser = res.data?.user?.role || "USER";
        console.log(res, "Dang nhap thanh cong");
        setIsLoadding(false);
        setIsSuccessLogin(true);
        setErrro("");
        setTimeout(() => {
          navigate("/");
        }, 2000);
        setUserRole(roleUser);
      }
    } catch (error) {
      setErrro("Đăng nhập không thành công! (Lỗi mạng hoặc sai thông tin)");
      console.log(error);
    } finally {
      // Tắt loading sau khi hoàn tất (thành công hoặc thất bại)
      setIsLoadding(false);
    }
  };
  return (
    <>
      <div className="flex flex-col items-center justify-center mt-50">
        <h1 className="font-bold text-4xl">Account</h1>
        <div className="mt-10 md:w-120 w-80 flex flex-col gap-5">
          <h2 className="font-bold md:text-3xl text-2xl">Đăng nhập</h2>
          <div className="flex flex-col gap-3">
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="px-5 py-2.5 border-2 border-gray-300 rounded-xl focus:outline-none w-full"
              onChange={handleChange}
            />
            <div className="relative">
              <input
                type={isShow ? "text" : "password"}
                name="password"
                placeholder="Password"
                className="px-5 py-2.5 border-2 border-gray-300 rounded-xl focus:outline-none w-full"
                onChange={handleChange}
              />
              <img
                onClick={() => handleShowPassword()}
                className="w-5 absolute top-1/4 right-5 cursor-pointer"
                src={icon_eye}
                alt="icon eye"
              />
            </div>
            <div>
              <Link to={"/register"}>
                <p className="hover:underline text-md text-gray-500 hover:text-red-500 w-fit">
                  Đăng kí
                </p>
              </Link>
              <p className="text-sm font-normal text-red-500 mt-1 text-end">
                {error}
              </p>
              <button
                disabled={isLoadding}
                onClick={() => handleSubmitLogin()}
                className={`px-4 py-2 border-2 border-black bg-black text-white rounded-xl focus:outline-none w-full font-semibold hover:bg-white hover:text-black transition duration-300 cursor-pointer mt-2 ${
                  isLoadding
                    ? "flex items-center gap-3 justify-center bg-white text-black"
                    : ""
                }`}
              >
                <p className={`${isLoadding ? "hidden" : "block"}`}>Xác nhận</p>
                <img
                  className={`w-6 ${isLoadding ? "block" : "hidden"}`}
                  src={icon_loadding}
                  alt="loadding gif"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`min-h-screen fixed inset-0 bg-black/50 backdrop-blur-sm flex flex-col items-center justify-center ${
          isSuccessLogin ? "flex" : "hidden"
        }`}
      >
        <div
          className={`bg-white shadow w-80  md:w-100 h-50 rounded-2xl flex flex-col items-center justify-center transition-all duration-500 ease-in-out`}
        >
          <h1 className={`text-xl font-bold`}>
            {userRole === "ADMIN"
              ? "Đăng nhập với ADMIN"
              : "Đăng nhập thành công"}
          </h1>
          <img className="w-20 mt-5" src={done} alt="icon done" />
        </div>
      </div>
    </>
  );
};

export default Login;
