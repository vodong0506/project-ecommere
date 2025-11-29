import React, { useState } from "react";
import close from "../../../assets/close.png";
import done from "../../../assets/done.png";
import icon_loadding from "../../../assets/icon_loadding.gif";
import notification from "../../../assets/notification.gif";
import { toSlug } from "../../../libs/utils/toSlug";
import { createCategories } from "../../../services/category-management";

const DialogCatelory = ({
  isOpenCategory,
  setIsOpenCatelory,
  handleGetList,
  isOpenDelete,
  setIsOpenDelete,
  selectedId,
  handleRemoveCategory,
}) => {
  const [formCategory, setFormCategory] = useState({
    name: "",
    description: "",
    image: "",
  });

  const [isSusses, setIsSusses] = useState(false);
  const [isLoadding, setIslLoadding] = useState(false);

  const handleClose = () => {
    setIsOpenCatelory(false);
    setIslLoadding(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormCategory((oldData) => ({
      ...oldData,
      [name]: value,
    }));
  };

  const handleAddCategoty = async () => {
    if (
      formCategory.name.trim() === "" ||
      formCategory.description.trim() === "" ||
      formCategory.image.trim() === ""
    ) {
      return;
    }
    setIslLoadding(true);
    const data = {
      ...formCategory,
      slug: toSlug(formCategory.name),
    };
    const res = await createCategories(data);
    console.log(res);
    if (res.status == 201) {
      handleGetList();
      setIslLoadding(false);
      setIsOpenCatelory(false);
      setIsSusses(true);
      setTimeout(() => {
        setIsSusses(false);
      }, 2000);
      setFormCategory({
        name: "",
        description: "",
        image: "",
      });
    }
  };

  const handleConfirmDelete = async () => {
    setIslLoadding(true); // bắt đầu loading
    await handleRemoveCategory(selectedId); // gọi API xóa
    setIsOpenDelete(false); // đóng dialog
    setIslLoadding(false); // kết thúc loading
  };

  return (
    <>
      <div
        className={`bg-black/40 shadow rounded-xl min-h-screen w-full inset-0 fixed flex items-center justify-center ${
          isOpenCategory
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className={`bg-white w-150 shadow rounded-sm transition-all duration-300 ease-in-out px-10 py-5 ${
            isOpenCategory ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <h1 className="font-normal text-xl">THÊM DOANH MỤC</h1>
            <img
              onClick={() => handleClose()}
              className="w-7 cursor-pointer"
              src={close}
              alt="img close"
            />
          </div>
          <hr className="bg-gray-400 h-0.5 mt-5" />
          <div className="mt-10 flex flex-col gap-4">
            <input
              type="text"
              name="name"
              value={formCategory.name}
              className="border border-gray-500 rounded-sm w-full px-4 py-3 outline-none"
              placeholder="Name..."
              onChange={handleChange}
            />
            <input
              type="text"
              name="name"
              value={toSlug(formCategory.name)}
              readOnly
              className="border border-gray-500 text-sm text-gray-500 rounded-sm w-full px-4 py-3 outline-none"
              placeholder="Slug..."
              onChange={handleChange}
            />
            <textarea
              name="description"
              rows={3}
              value={formCategory.description}
              className="border border-gray-500 rounded-sm w-full px-4 py-3 outline-none resize-none"
              placeholder="Description..."
              onChange={handleChange}
            />
            <div className="flex flex-col gap-4">
              <input
                type="text"
                name="image"
                value={formCategory.image}
                className="border border-gray-500 rounded-sm w-full px-4 py-3 outline-none"
                placeholder="Link image..."
                onChange={handleChange}
              />

              {/* Hiển thị ảnh nếu có link hợp lệ */}
              {formCategory.image && (
                <img
                  src={formCategory.image}
                  alt="Preview"
                  className="w-40 h-40 object-cover rounded-md border border-gray-300"
                />
              )}
            </div>
          </div>
          <div className="flex flex-row-reverse gap-5 justify-start mt-5">
            <button
              disabled={isLoadding}
              onClick={() => handleAddCategoty()}
              className={`bg-green-500 px-4 py-2 rounded-sm font-bold text-white cursor-pointer hover:bg-green-700 ${
                isLoadding
                  ? "flex items-center gap-3 bg-white hover:bg-white"
                  : ""
              }`}
            >
              <img
                className={`w-5 ${isLoadding ? "block" : "hidden"}`}
                src={icon_loadding}
                alt="loadding gif"
              />
              <p className={`${isLoadding ? "hidden" : "block"}`}>Xác nhận</p>
            </button>
            <button
              onClick={handleClose}
              className="bg-gray-500 px-4 py-2 rounded-sm font-bold text-white cursor-pointer hover:bg-gray-700"
            >
              Quay lại
            </button>
          </div>
        </div>
      </div>
      <div
        className={`fixed top-15 right-0 transition-all duration-300 bg-green-400 px-6 py-4.5 rounded-sm flex gap-10 items-center justify-between  ${
          isSusses ? "-translate-x-10" : "translate-x-65"
        }`}
      >
        <p className="text-white font-bold">Thêm thành công</p>
        <img className="w-5" src={done} alt="icon done" />
      </div>
      {/* Thong bao co muon xoa doanh muc nay khong */}
      <div
        className={`bg-black/40 shadow rounded-xl min-h-screen w-full inset-0 fixed flex items-center justify-center ${
          isOpenDelete
            ? "opacity-100 pointer-events-auto animate-shake"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="bg-white w-100 p-5 rounded-md">
          <div className="flex items-center justify-between">
            <img className="w-15" src={notification} alt="notification gif" />
            <p className="text-xl font-semibold">Chắc chắn xóa doanh mục này</p>
          </div>
          <hr className="bg-gray-500 mt-5" />
          <div className="flex items-center justify-end mt-5 gap-5">
            <button
              onClick={() => setIsOpenDelete(false)}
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
    </>
  );
};

export default DialogCatelory;
