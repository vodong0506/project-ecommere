import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import profileIcon from "../../../assets/ico_user.png";

const ProfileAccount = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (!user) {
      navigate("/login");
      return;
    }
    // Tính năng đang phát triển - không gọi API
    setError(
      "Tính năng đang được phát triển. Vui lòng liên hệ với chúng tôi để xem đơn hàng."
    );
    setOrders([]);
    setLoading(false);
  }, [user, navigate]);

  return (
    <section className="container mt-20 md:mt-25 lg:mt-30 mx-5 mb-20">
      {/* Breadcrumb */}
      <div className="flex gap-1 mb-10">
        <Link to={"/"}>
          <p className="text-sm text-blue-500 underline">Trang chủ</p>
        </Link>
        <p>/</p>
        <p className="text-sm">Tài khoản</p>
      </div>

      {/* Page Title */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold">Tài khoản của tôi</h1>
        <div className="mt-5 h-1 w-full bg-black"></div>
      </div>

      <div className="lg:grid lg:grid-cols-3 gap-8">
        {/* Left Column - Profile Information */}
        <div className="lg:col-span-1 mb-8 lg:mb-0">
          <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-20">
            <div className="flex flex-col items-center mb-6">
              <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                <img
                  src={profileIcon}
                  alt="Profile"
                  className="w-16 h-16 object-contain"
                />
              </div>
              <h2 className="text-2xl font-bold mb-2">
                {user ? user?.name : "Người dùng"}
              </h2>
              <p className="text-gray-600 text-sm">
                {user ? user?.email : "Đăng nhập để hiển thị email"}
              </p>
            </div>

            <div className="border-t pt-6 space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Số điện thoại</p>
                <p className="font-medium">{"Chưa cập nhật"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Địa chỉ</p>
                <p className="font-medium">{"Chưa cập nhật"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Tổng đơn hàng</p>
                <p className="font-semibold text-lg text-red-600">
                  {orders.length} đơn
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t">
              <Link
                to="/shopping-cart"
                className="block w-full bg-black text-white py-3 rounded-full font-semibold text-center hover:bg-gray-800 transition-all mb-3"
              >
                Xem giỏ hàng
              </Link>
              <Link
                to="/products"
                className="block w-full bg-gray-200 text-black py-3 rounded-full font-semibold text-center hover:bg-gray-300 transition-all"
              >
                Tiếp tục mua sắm
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column - Orders List */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Lịch sử đơn hàng</h2>

            {loading ? (
              <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
              </div>
            ) : error ? (
              <div className="text-center py-10">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-4">
                  <p className="text-yellow-800 mb-2">
                    <strong>Thông báo:</strong>
                  </p>
                  <p className="text-yellow-700">{error}</p>
                </div>
                <a
                  href="https://zalo.me/0345370754"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition-all cursor-pointer"
                >
                  Liên hệ ngay
                </a>
              </div>
            ) : orders.length === 0 && !error ? (
              <div className="text-center py-20">
                <img
                  src={profileIcon}
                  alt="No orders"
                  className="w-24 h-24 mx-auto mb-4 opacity-50"
                />
                <p className="text-gray-600 text-lg mb-4">
                  Bạn chưa có đơn hàng nào
                </p>
                <Link
                  to="/products"
                  className="inline-block bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition-all"
                >
                  Bắt đầu mua sắm
                </Link>
              </div>
            ) : (
              <div className="space-y-4"></div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileAccount;
