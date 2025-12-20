import React from "react";
import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-50 to-gray-100 py-20 px-4">
      <div className="max-w-4xl w-full text-center">
        {/* 404 */}
        <Motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
          className="mb-8"
        >
          <h1 className="text-9xl md:text-[12rem] font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-500 via-purple-500 to-pink-500">
            404
          </h1>
        </Motion.div>

        {/* Message */}
        <Motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Oops! Trang không tìm thấy
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Trang bạn tìm không tồn tại hoặc đã bị di chuyển.
          </p>
        </Motion.div>

        {/* Decorative */}
        <Motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mb-10 flex justify-center gap-4"
        >
          <div className="w-20 h-20 rounded-full bg-blue-200 opacity-20"></div>
          <div className="w-20 h-20 rounded-full bg-purple-200 opacity-20"></div>
          <div className="w-20 h-20 rounded-full bg-pink-200 opacity-20"></div>
        </Motion.div>

        {/* Actions */}
        <Motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link to="/">
            <Motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-linear-to-r from-blue-500 to-purple-500 text-white rounded-full font-semibold shadow-lg"
            >
              <i className="fas fa-home mr-2"></i>
              Về trang chủ
            </Motion.button>
          </Link>

          <Motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.history.back()}
            className="px-8 py-3 bg-white text-gray-700 rounded-full border shadow-md"
          >
            <i className="fas fa-arrow-left mr-2"></i>
            Quay lại
          </Motion.button>
        </Motion.div>

        {/* Links */}
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-12 flex flex-wrap justify-center gap-6 text-gray-600"
        >
          <Link
            to="/products"
            className="hover:text-blue-500 flex items-center gap-2"
          >
            <i className="fas fa-shopping-bag"></i>
            Sản phẩm
          </Link>
          <Link
            to="/shopping-cart"
            className="hover:text-blue-500 flex items-center gap-2"
          >
            <i className="fas fa-shopping-cart"></i>
            Giỏ hàng
          </Link>
          <Link
            to="/profile"
            className="hover:text-blue-500 flex items-center gap-2"
          >
            <i className="fas fa-user"></i>
            Tài khoản
          </Link>
        </Motion.div>
      </div>
    </div>
  );
};

export default NotFound;
