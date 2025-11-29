import React from "react";

const ProductManagement = () => {
  const handleOpenProduct = () => {};
  return (
    <>
      <div>
        <div className="flex justify-end">
          <button
            onClick={() => handleOpenProduct()}
            className="bg-green-600 text-white rounded-md hover:bg-green-700 transition duration-300 px-4 py-2 cursor-pointer hover:shadow-md shadow-green-200"
          >
            THÊM SẢN PHẨM
          </button>
        </div>
        <table className="min-w-full table-auto border border-gray-300 text-sm text-left text-gray-700 my-5">
          <thead className="bg-gray-100 text-gray-900 uppercase">
            <tr>
              <th className="px-4 py-2 border-b w-1/7">Tên sản phẩm</th>
              <th className="px-4 py-2 border-b w-1/7">Hình Ảnh</th>
              <th className="px-4 py-2 border-b w-1/7">Doanh mục</th>
              <th className="px-4 py-2 border-b w-1/7">Giá</th>
              <th className="px-4 py-2 border-b w-1/7">Mô tả</th>
              <th className="px-4 py-2 border-b w-1/7">Thời gian tạo</th>
              <th className="px-4 py-2 border-b w-1/7">Hành động</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="px-4 py-2 border-b">Áo thun nam</td>
              <td className="px-4 py-2 border-b">
                <img src="https://via.placeholder.com/80" alt="Áo thun" />
              </td>
              <td className="px-4 py-2 border-b">Thời trang</td>
              <td className="px-4 py-2 border-b">250,000 VND</td>
              <td className="px-4 py-2 border-b">Áo thun cotton thoáng mát</td>
              <td className="px-4 py-2 border-b">2025-11-20</td>
              <td className="px-4 py-2 border-b">
                <button className="bg-blue-500 text-white px-2 py-1 rounded">
                  Sửa
                </button>
                <button className="bg-red-500 text-white px-2 py-1 rounded ml-2">
                  Xóa
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default ProductManagement;
