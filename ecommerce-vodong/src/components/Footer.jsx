import React from "react";

const Footer = () => {
  return (
    <>
      <footer className="bg-gray-900 text-gray-300 py-10 mt-25 md:mt-40 lg:mt-25">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Cột 1 - Thương hiệu */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              VoDong Fashion
            </h2>
            <p className="text-sm leading-relaxed">
              Nâng tầm phong cách của bạn với những thiết kế thời trang hiện
              đại, chất lượng và đậm dấu ấn cá nhân.
            </p>
          </div>

          {/* Cột 2 - Liên kết nhanh */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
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
            <h3 className="text-lg font-semibold text-white mb-3">Hỗ trợ</h3>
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
            <h3 className="text-lg font-semibold text-white mb-3">
              Kết nối với chúng tôi
            </h3>
            <div className="flex space-x-4 mt-2">
              <a href="#" className="hover:text-white">
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a href="#" className="hover:text-white">
                <i className="fab fa-instagram text-xl"></i>
              </a>
              <a href="#" className="hover:text-white">
                <i className="fab fa-tiktok text-xl"></i>
              </a>
            </div>
          </div>
        </div>

        {/* Dòng bản quyền */}
        <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm">
          © 2025{" "}
          <span className="font-semibold text-white">VoDong Fashion</span>. All
          rights reserved.
        </div>
      </footer>
    </>
  );
};

export default Footer;
