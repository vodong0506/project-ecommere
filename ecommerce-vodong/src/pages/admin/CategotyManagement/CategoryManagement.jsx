import React, { useEffect, useState } from "react";
import DialogCatelory from "./DialogCatelory";
import useGetListCategory from "../../../hooks/useGetListCategory";
import { removeCategories } from "../../../services/category-management";
import { useSearchParams } from "react-router-dom";
import dayjs from "dayjs";

const LIMIT_RECORD_PER_PAGE = 10;
const CategoryManagement = () => {
  const [isOpenCategory, setIsOpenCatelory] = useState(false);
  const [isOpenDelete, setIsOpenDelete] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    if (!searchParams.get("page")) {
      setSearchParams({
        page: 1,
        limit: LIMIT_RECORD_PER_PAGE,
        order: "desc",
        sortBy: "createdAt",
      });
    }
  }, [searchParams, setSearchParams]);
  const page = parseInt(searchParams.get("page")) || 1;
  // const limit = searchParams.get("limit");
  // const order = searchParams.get("order");
  // const sortBy = searchParams.get("sortBy");

  const { data, handleGetList, isLoading } = useGetListCategory({
    page,
    limit: LIMIT_RECORD_PER_PAGE,
  });
  console.log(isLoading);

  const handleChangePage = (p) => {
    setSearchParams({
      page: p,
      limit: LIMIT_RECORD_PER_PAGE,
      order: "desc",
      sortBy: "createdAt",
    });
  };

  const handleOpenCategory = () => {
    setIsOpenCatelory(true);
  };

  const handleAskDelete = (id) => {
    setSelectedId(id);
    setIsOpenDelete(true);
  };

  const handleRemoveCategory = async (id) => {
    const res = await removeCategories(id);
    console.log(res);
    if (res.status === 204) {
      setIsOpenDelete(false);
      handleGetList();
    }
  };

  const handleDetailCategory = async () => {};
  return (
    <>
      <div>
        <div className="flex justify-end">
          <button
            onClick={() => handleOpenCategory()}
            className="bg-green-600 text-white rounded-md hover:bg-green-700 transition duration-300 px-4 py-2 cursor-pointer hover:shadow-md shadow-green-200"
          >
            THÊM DOANH MỤC
          </button>
        </div>
        <table className="min-w-full table-auto border border-gray-300 text-sm text-left text-gray-700 my-5">
          <thead className="bg-gray-100 text-gray-900 uppercase">
            <tr>
              <th className="px-4 py-2 border-b w-1/5">Tên danh mục</th>
              <th className="px-4 py-2 border-b w-1/10">Hình Ảnh</th>
              <th className="px-4 py-2 border-b w-3/10">Mô tả</th>
              <th className="px-4 py-2 border-b w-1/5">Thời gian tạo</th>
              <th className="px-4 py-2 border-b w-1/5">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {data &&
              data.data.map((item) => {
                return (
                  <tr key={item._id} className="hover:bg-gray-100">
                    <td className="px-4 py-2 border-b text-gray-700 w-1/5">
                      {item.name}
                    </td>
                    <td className="px-4 py-2 border-b text-gray-700 w-1/10">
                      {item.image ? <img src={item.image} width={100} /> : "-"}
                    </td>
                    <td className="px-4 py-2 border-b text-gray-700 w-3/10">
                      {item.description}
                    </td>
                    <td className="px-4 py-2 border-b text-gray-700 w-1/5">
                      {dayjs(item.createdAt).format("DD-MM-YYYY HH:mm")}
                    </td>
                    <td className="px-4 py-2 border-b text-gray-700 w-1/5">
                      <button
                        onClick={() => handleDetailCategory(item._id)}
                        className="px-4 py-2 rounded font-mono cursor-pointer text-blue-500 border border-blue-500 mr-5 hover:shadow-md shadow-blue-500 duration-300 "
                      >
                        UPDATE
                      </button>
                      <button
                        onClick={() => handleAskDelete(item._id)}
                        className="px-4 py-2 rounded font-mono cursor-pointer text-red-500 border border-red-500 hover:shadow-md shadow-red-500 duration-300 "
                      >
                        DELETE
                      </button>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
        {data && data.data.length > 0 && (
          <div className="flex justify-between items-center px-4 py-3 mb-10 bg-blue-500 text-white">
            <div className="text-sm text-white">
              Hiển thị danh mục thứ {(page - 1) * LIMIT_RECORD_PER_PAGE + 1} đến{" "}
              {page < Math.ceil(data.total / LIMIT_RECORD_PER_PAGE)
                ? page * LIMIT_RECORD_PER_PAGE
                : data.total}{" "}
              trong tổng số {data.total}
            </div>
            <div>
              <ul className="inline-flex -space-x-px text-sm">
                {[...Array(Math.ceil(data.total / LIMIT_RECORD_PER_PAGE))].map(
                  (_, index) => (
                    <li key={index}>
                      <button
                        onClick={() => handleChangePage(index + 1)}
                        className={`px-3 py-2 border cursor-pointer ${
                          page === index + 1
                            ? "bg-blue-700 text-white"
                            : "bg-white text-blue-500 hover:bg-blue-300 hover:text-white"
                        }`}
                      >
                        {index + 1}
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        )}
      </div>
      <div>
        <DialogCatelory
          isOpenCategory={isOpenCategory}
          setIsOpenCatelory={setIsOpenCatelory}
          handleGetList={handleGetList}
          isOpenDelete={isOpenDelete}
          setIsOpenDelete={setIsOpenDelete}
          selectedId={selectedId}
          handleRemoveCategory={handleRemoveCategory}
        />
      </div>
    </>
  );
};

export default CategoryManagement;
