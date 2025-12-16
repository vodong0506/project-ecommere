import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import useGetListProducts from "../../../hooks/useGetListProduct";
import { useEffect, useState } from "react";
import useReducerUpdateFilterProducts, {
  UPDATE_FILTER_ACTION_PRODUCT,
} from "../../../hooks/useReducerUpdateFilterProducts";
import { formatBigNumber } from "../../../libs/utils/format-big-number";
import dayjs from "dayjs";
import DialogProduct from "./DialogProduct";
import { removeProducts } from "../../../services/product-management";

const LIMIT_RECORD_PER_PAGE = 10;
const ProductManagement = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [openDeleteProduct, setOpenDeleteProduct] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const { state, dispatch } = useReducerUpdateFilterProducts();
  const { data, handleGetList, isLoading } = useGetListProducts(state);
  // console.log("Products", data);

  const handOpenAddProduct = () => {
    navigate("add");
  };

  const handleChangePage = (event, page) => {
    dispatch({
      type: UPDATE_FILTER_ACTION_PRODUCT.CHANGE_PAGE,
      payload: { page },
    });
  };

  useEffect(() => {
    if (location.state?.shouldRefresh) {
      handleGetList();
    }
    handleGetList();
  }, [location, handleGetList]);

  useEffect(() => {
    let tmpDataFilter = {
      page: 1,
      limit: LIMIT_RECORD_PER_PAGE,
      order: "desc",
      sortBy: "createdAt",
    };
    if (searchParams.size > 0) {
      const dataFromSearchParams = JSON.parse(
        '{"' +
          decodeURI(
            searchParams.toString().replace(/&/g, '","').replace(/=/g, '":"')
          ) +
          '"}'
      );
      //console.log(dataFromSearchParams, "dataFromSearchParams", searchParams);

      tmpDataFilter = {
        page: parseInt(dataFromSearchParams["page"]) || 1,
        limit: dataFromSearchParams["limit"] || LIMIT_RECORD_PER_PAGE,
        order: "desc",
        sortBy: "createdAt",
      };
      if (dataFromSearchParams["id"]) {
        tmpDataFilter.id = dataFromSearchParams["id"];
      }
      dispatch({
        type: UPDATE_FILTER_ACTION_PRODUCT.INITIAL,
        payload: { ...tmpDataFilter },
      });
    } else {
      dispatch({
        type: UPDATE_FILTER_ACTION_PRODUCT.INITIAL,
        payload: tmpDataFilter,
      });
    }
  }, [dispatch, searchParams]);

  useEffect(() => {
    if (state) {
      const stringJson = JSON.stringify({
        ...state,
        limit: LIMIT_RECORD_PER_PAGE,
      });
      //console.log(state, "state");

      const dataFilterJson = JSON.parse(stringJson);
      //console.log(dataFilterJson, "stringJson");

      setSearchParams(new URLSearchParams(dataFilterJson));
    }
  }, [state, setSearchParams]);

  const handleRemoveProduct = async (id) => {
    const res = await removeProducts(id);
    console.log(res);
    if (res.status === 204) {
      handleGetList();
      setOpenDeleteProduct(false);
    }
  };

  const handleAskDeleteProduct = (id) => {
    setSelectedId(id);
    setOpenDeleteProduct(true);
  };

  return (
    <>
      <div>
        {isLoading && (
          <div className="flex min-h-screen items-center justify-center">
            <div className="loader"></div>
          </div>
        )}
        {!isLoading && data && (
          <>
            <div className="mb-10">
              <div className="flex justify-end">
                <button
                  onClick={() => handOpenAddProduct()}
                  className="bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-300 px-4 py-2 cursor-pointer hover:shadow-md shadow-blue-100"
                >
                  THÊM SẢN PHẨM
                </button>
              </div>
              <table className="min-w-full table-auto border border-gray-300 text-sm text-left text-gray-700 my-5">
                <thead className="bg-gray-100 text-gray-900 uppercase">
                  <tr>
                    <th className="px-4 py-2 border-b w-1/7">Tên sản phẩm</th>
                    <th className="px-4 py-2 border-b w-1/7">Hình Ảnh</th>
                    <th className="px-4 py-2 border-b w-1/7">Danh mục</th>
                    <th className="px-4 py-2 border-b w-1/7">Giá</th>
                    <th className="px-4 py-2 border-b w-1/7">Mô tả</th>
                    <th className="px-4 py-2 border-b w-1/7">Thời gian tạo</th>
                    <th className="px-4 py-2 border-b w-1/7">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {data &&
                    data.products.map((item) => (
                      <tr key={item._id}>
                        <td className="px-4 py-2 border-b text-gray-700">
                          {item.name} {item.id}
                        </td>
                        <td className="px-4 py-2 border-b text-gray-700">
                          <img
                            src={item.images[0]}
                            width={100}
                            alt="image product"
                          />
                        </td>
                        <td className="px-4 py-2 border-b text-gray-700">
                          {item?.categoryId?.name || "doanh muc khong ton tai"}
                        </td>
                        <td className="px-4 py-2 border-b text-gray-700">
                          {formatBigNumber(item.price, true)}
                        </td>
                        <td className="px-4 py-2 border-b text-gray-700">
                          {item.description ? item.description : "-"}
                        </td>
                        <td className="px-4 py-2 border-b text-gray-700">
                          {dayjs(item.createdAt).format("DD-MM-YYYY HH:mm")}
                        </td>
                        <td className="px-4 py-2 border-b text-gray-700">
                          <button
                            onClick={() => navigate(`add?id=${item._id}`)}
                            className="px-4 py-2 rounded font-mono cursor-pointer text-blue-500 border border-blue-500 mr-5 hover:shadow-md shadow-blue-500 duration-300 "
                          >
                            UPDATE
                          </button>
                          <button
                            onClick={() => handleAskDeleteProduct(item._id)}
                            className="px-4 py-2 rounded font-mono cursor-pointer text-red-500 border border-red-500 hover:shadow-md shadow-red-500 duration-300 "
                          >
                            DELETE
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
              {data && data.products.length > 0 && (
                <div className="flex justify-between items-center px-3 py-5 bg-blue-500">
                  <div className="text-sm text-white">
                    <span>
                      Hiển thị sản phẩm thứ{" "}
                      {((data?.page || 1) - 1) * LIMIT_RECORD_PER_PAGE + 1} đến{" "}
                      {(data?.page || 1) <
                      Math.ceil(data.total / LIMIT_RECORD_PER_PAGE)
                        ? (data?.page || 1) * LIMIT_RECORD_PER_PAGE
                        : data.total}{" "}
                      trong tổng số {data.total}
                    </span>
                  </div>

                  {/* Phân trang custom */}
                  <div className="flex gap-1">
                    {/* Các số trang */}
                    {Array.from(
                      { length: Math.ceil(data.total / LIMIT_RECORD_PER_PAGE) },
                      (_, i) => i + 1
                    ).map((pageNum) => (
                      <button
                        key={pageNum}
                        onClick={() => handleChangePage(null, pageNum)}
                        className={`px-3 py-1 border rounded cursor-pointer ${
                          pageNum === (data?.page || 1)
                            ? "bg-blue-700 text-white"
                            : "bg-white text-blue-500 hover:bg-blue-300 hover:text-white"
                        }`}
                      >
                        {pageNum}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
      <div>
        <DialogProduct
          openDeleteProduct={openDeleteProduct}
          setOpenDeleteProduct={setOpenDeleteProduct}
          selectedId={selectedId}
          handleRemoveProduct={handleRemoveProduct}
        />
      </div>
    </>
  );
};

export default ProductManagement;
