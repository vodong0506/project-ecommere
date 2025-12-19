import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import icon_eye from "../assets/ico_eye.png";
// import axios from "axios";
import { API_REGISTER } from "../constant/api";
import axiosClient from "../services/axiosClient";

const Register = () => {
  const [isShow, setIsShow] = useState(false);
  const [formRegister, setFormRegister] = useState({
    name: "",
    email: "",
    password: "",
    // role: "ADMIN",
  });
  const [error, setError] = useState("");
  const navigata = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []); // chạy 1 lần khi component mount

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormRegister({
      ...formRegister,
      [name]: value,
    });
  };

  const handleShowPassword = () => {
    setIsShow(!isShow);
  };

  const handleSubmitRegister = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const numberRegex = /\d/;
    const onlyNumber = /^\d+$/;
    if (
      !formRegister.name.trim() ||
      !formRegister.email.trim() ||
      !formRegister.password.trim()
    ) {
      setError("Khong duoc de trong thong tin!");
      return;
    }
    if (!emailRegex.test(formRegister.email)) {
      setError("Email khong hop le!");
      return;
    }
    if (numberRegex.test(formRegister.name)) {
      setError("Name không được chứa số!");
      return;
    }
    if (typeof formRegister.name !== "string") {
      setError("Name khong hop le!");
      return;
    }
    if (onlyNumber.test(formRegister.password)) {
      setError("Password quá yếu, nên bao gồm chữ và số!");
      return;
    }

    // Kiểm tra độ dài
    if (formRegister.password.length < 6) {
      setError("Password phải có ít nhất 6 ký tự!");
      return;
    }
    try {
      const res = await axiosClient.post(API_REGISTER, formRegister);
      console.log(res);
      if (res.status === 201) {
        alert("Dang ki thanh cong");
        navigata("/login");
        setFormRegister({
          name: "",
          email: "",
          password: "",
        });
      }
    } catch (error) {
      console.log(error);
      alert("Dang ki that bai");
    }
  };
  return (
    <>
      <div className="flex flex-col items-center justify-center mt-50 ">
        <h1 className="font-bold text-4xl">Account</h1>
        <div className="mt-10 md:w-120 w-80 flex flex-col gap-5">
          <h2 className="font-bold md:text-3xl text-2xl">Đăng kí</h2>
          <div className="flex flex-col gap-3">
            <input
              type="text"
              name="name"
              placeholder="Fullname"
              className="px-5 py-2.5 border-2 border-gray-300 rounded-xl focus:outline-none w-full"
              onChange={handleChange}
            />
            {/* <select
              name="role"
              value={formRegister.role}
              onChange={handleChange}
              className="px-5 py-2.5 border-2 border-gray-300 rounded-xl focus:outline-none w-full"
            >
              <option value="USER">Người dùng</option>
              <option value="ADMIN">Quản trị viên</option>
            </select> */}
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
              <Link to={"/login"}>
                <p className="hover:underline text-md text-gray-500 hover:text-red-500 w-fit">
                  Đăng nhập
                </p>
              </Link>
              <p className="text-sm font-normal text-red-500 mt-1 text-end">
                {error}
              </p>
              <button
                onClick={() => handleSubmitRegister()}
                className="px-4 py-2 border-2 border-black bg-black text-white rounded-xl focus:outline-none w-full font-semibold hover:bg-gray-500 transition duration-300 cursor-pointer mt-2"
              >
                Tạo tài khoản
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
