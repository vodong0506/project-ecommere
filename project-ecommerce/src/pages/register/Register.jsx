import axios from "axios";
import React, { useState } from "react";
import { API_REGISTER } from "../../constant/apis";
import axiosClient from "../../services/axiosClient";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Register = () => {
  const navigate = useNavigate();
  const [formRegister, setFormRegister] = useState({
    name: "",
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormRegister({
      ...formRegister,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    try {
      const res = await axiosClient.post(API_REGISTER, formRegister);
      console.log(res, "ressss");
      if (res.status === 201) {
        toast.success("Đăng ký thành công", {
          autoClose: 1000,
          position: "top-right",
        });
        navigate("/login");
      }
    } catch (error) {}
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-md bg-white p-8 shadow rounded">
        <h2 className="text-2xl font-bold mb-6">Đăng ký</h2>
        <input
          name="name"
          type="text"
          placeholder="Họ và tên"
          className="w-full p-2 border mb-4"
          onChange={handleChange}
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          className="w-full p-2 border mb-4"
          onChange={handleChange}
        />
        <input
          name="password"
          type="password"
          placeholder="Mật khẩu"
          className="w-full p-2 border mb-4"
          onChange={handleChange}
        />
        <button
          onClick={handleSubmit}
          className="w-full bg-green-600 text-white p-2 rounded"
        >
          Đăng ký
        </button>
      </div>
    </div>
  );
};

export default Register;
