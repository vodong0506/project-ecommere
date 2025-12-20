import React from "react";

const Footer = () => {
  return (
    <>
      <footer className="bg-gray-200 text-gray-700 py-10 mt-25 md:mt-40 lg:mt-25">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Cột 1 - Thương hiệu */}
          <div>
            <h2 className="text-2xl font-bold mb-4">VoDong Fashion</h2>
            <p className="text-sm leading-relaxed text-gray-500">
              Nâng tầm phong cách của bạn với những thiết kế thời trang hiện
              đại, chất lượng và đậm dấu ấn cá nhân.
            </p>
          </div>

          {/* Cột 2 - Liên kết nhanh */}
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-3">
              Liên kết nhanh
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="hover:text-white">
                  Trang chủ
                </a>
              </li>
              <li>
                <a href="/shop" className="hover:text-white">
                  Cửa hàng
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-white">
                  Giới thiệu
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-white">
                  Liên hệ
                </a>
              </li>
            </ul>
          </div>

          {/* Cột 3 - Hỗ trợ */}
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-3">Hỗ trợ</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/faq" className="hover:text-white">
                  Câu hỏi thường gặp
                </a>
              </li>
              <li>
                <a href="/shipping" className="hover:text-white">
                  Chính sách vận chuyển
                </a>
              </li>
              <li>
                <a href="/returns" className="hover:text-white">
                  Đổi trả & Hoàn tiền
                </a>
              </li>
              <li>
                <a href="/privacy" className="hover:text-white">
                  Bảo mật thông tin
                </a>
              </li>
            </ul>
          </div>

          {/* Cột 4 - Mạng xã hội */}
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-3">
              Kết nối với chúng tôi
            </h3>
            <div className="flex space-x-4 mt-2">
              <a
                href="https://www.facebook.com/vo.ong.554825/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-500 hover:border hover:bg-white rounded-full p-1"
              >
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a
                href="https://www.instagram.com/vodong0506/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:border hover:bg-orange-500 rounded-full p-1"
              >
                <i className="fab fa-instagram text-xl"></i>
              </a>
              <a
                href="https://www.tiktok.com/@vodong0506?lang=vi-VN"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:border hover:bg-black rounded-full p-1"
              >
                <i className="fab fa-tiktok text-xl"></i>
              </a>
            </div>
          </div>
        </div>

        {/* Dòng bản quyền */}
        <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm">
          © 2025{" "}
          <span className="font-semibold text-gray-700">VoDong Fashion</span>.
          All rights reserved.
        </div>
      </footer>
    </>
  );
};

export default Footer;
