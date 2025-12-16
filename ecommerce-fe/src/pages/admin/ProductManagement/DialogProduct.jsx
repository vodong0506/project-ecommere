import React, { useState } from "react";
import icon_loadding from "../../../assets/icon_loadding.gif";
import notification from "../../../assets/notification.gif";

const DialogProduct = ({
  openDeleteProduct,
  setOpenDeleteProduct,
  selectedId,
  handleRemoveProduct,
}) => {
  const [isLoadding, setIslLoadding] = useState(false);

  const handleConfirmDelete = async () => {
    setIslLoadding(true); // bắt đầu loading
    await handleRemoveProduct(selectedId); // gọi API xóa
    setOpenDeleteProduct(false); // đóng dialog
    setIslLoadding(false); // kết thúc loading
  };

  return (
    <>
      <div>
        <div
          className={`bg-black/40 min-h-screen w-full inset-0 fixed flex items-center justify-center ${
            openDeleteProduct
              ? "opacity-100 pointer-events-auto animate-shake"
              : "opacity-0 pointer-events-none"
          }`}
        >
          <div className="bg-white w-100 p-5 rounded-md shadow-2xl">
            <div className="flex items-center justify-between">
              <img className="w-15" src={notification} alt="notification gif" />
              <p className="text-xl font-semibold">
                Chắc chắn xóa sản phẩm này
              </p>
            </div>
            <hr className="bg-gray-500 mt-5" />
            <div className="flex items-center justify-end mt-5 gap-5">
              <button
                onClick={() => setOpenDeleteProduct(false)}
                className="px-4 py-2 cursor-pointer text-gray-500"
              >
                <p>Không</p>
              </button>
              <button
                onClick={() => handleConfirmDelete()}
                className="px-4 py-2 cursor-pointer text-red-500"
              >
                <img
                  className={`w-5 ${isLoadding ? "block" : "hidden"}`}
                  src={icon_loadding}
                  alt="icon_loadding"
                />
                <p className={`${isLoadding ? "hidden" : "block"}`}>Có</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DialogProduct;
