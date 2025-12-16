import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import useGetListCategory from "../../../hooks/useGetListCategory";
import ico_delete from "../../../assets/delete.png";
import ico_remove from "../../../assets/remove.png";
import icon_loadding from "../../../assets/icon_loadding.gif";
import {
  createProducts,
  updateProduct,
} from "../../../services/product-management";
import useGetDetailProduct from "../../../services/useGetDetailProduct";

const AddProduct = () => {
  const { data, handleGetList /*isLoading*/ } = useGetListCategory({
    page: 1,
    limit: 10,
  });
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const { detailProduct } = useGetDetailProduct(id);
  const [isLoadding, setIsLoadding] = useState(false);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    salePercent: "",
    images: [""],
    categoryId: "",
    amount: "",
    attributes: {},
  });

  const [initialForm, setInitialForm] = useState(null); // chứa dữ liệu gốc khi edit

  const [newAttr, setNewAttr] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (index, value) => {
    const newImages = [...form.images];
    newImages[index] = value;
    setForm((prev) => ({ ...prev, images: newImages }));
  };

  const handleRemoveImage = (index) => {
    const newImages = [...form.images];
    newImages.splice(index, 1);
    setForm((prev) => ({ ...prev, images: newImages }));
  };

  const handleAddImage = () => {
    setForm((prev) => ({ ...prev, images: [...prev.images, ""] }));
  };

  const handleAddAttr = () => {
    if (newAttr && !form.attributes[newAttr]) {
      setForm((prev) => ({
        ...prev,
        attributes: { ...prev.attributes, [newAttr]: [] },
      }));
      setNewAttr("");
    }
  };

  const handleAttrValueAdd = (key, value) => {
    const current = form.attributes[key] || [];
    if (value && !current.includes(value)) {
      const updated = [...current, value];
      setForm((prev) => ({
        ...prev,
        attributes: { ...prev.attributes, [key]: updated },
      }));
    }
  };

  const handleAttrValueDelete = (key, valueToDelete) => {
    const updateAttr = form.attributes[key].filter(
      (val) => val !== valueToDelete
    );
    setForm((prev) => ({
      ...prev,
      attributes: { ...prev.attributes, [key]: updateAttr },
    }));
  };

  const getChangedFields = (original, updated) => {
    const changed = {};

    Object.keys(updated).forEach((key) => {
      const originalValue = original[key];
      const updatedValue = updated[key];

      const isObject =
        typeof updatedValue === "object" && updatedValue !== null;

      const isDifferent = isObject
        ? JSON.stringify(originalValue) !== JSON.stringify(updatedValue)
        : originalValue !== updatedValue;

      if (isDifferent) {
        changed[key] = updatedValue;
      }
    });

    return changed;
  };

  const hanldeCreateProduct = async () => {
    if (form.categoryId === "not_select") {
      return;
    }
    if (
      !form.name ||
      !form.description ||
      !form.price ||
      !form.amount ||
      !form.categoryId ||
      form.categoryId === "not_select"
    ) {
      alert("Vui lòng nhập đầy đủ thông tin sản phẩm!");
      return;
    }
    const parseForm = {
      ...form,
      amount: +form.amount,
      price: +form.price,
      salePercent: +form.salePercent,
      categoryId: form.categoryId || null,
    };
    console.log(parseForm);
    setIsLoadding(true);
    if (id) {
      const changedFields = getChangedFields(initialForm, parseForm);
      if (Object.keys(changedFields).length === 0) {
        console.log("Không có thay đổi nào.");
        alert("Không có thay đổi nào.");
        setIsLoadding(false);
        return;
      }
      const res = await updateProduct(id, changedFields);
      console.log(res);
      if (res._id) {
        setIsLoadding(false);
        navigate("/admin/product", {
          state: { shouldRefresh: true },
        });
      }
    } else {
      try {
        const res = await createProducts(parseForm);
        console.log("Tao san pham thanh cong", res);
        if (res.status === 201 && res.data?._id) {
          setIsLoadding(false);
          navigate("/admin/product", {
            state: { shouldRefresh: true },
          });
          handleGetList();
          setForm({
            name: "",
            description: "",
            price: "",
            salePercent: "",
            images: [""],
            categoryId: "",
            amount: "",
            attributes: {},
          });
        }
      } catch (err) {
        console.log("BACKEND ERROR:", err.response?.data);
      }
    }
  };

  useEffect(() => {
    if (detailProduct) {
      const normalized = {
        ...detailProduct,
        categoryId: detailProduct.categoryId?._id || "",
        price: +detailProduct.price,
        amount: +detailProduct.amount,
        salePercent: +detailProduct.salePercent,
      };

      setForm(normalized);
      setInitialForm(normalized); // <-- phải lưu FULL
    }
  }, [detailProduct]);

  return (
    <>
      <div className="mb-10">
        <div className="font-semibold text-lg">
          <h6>{id ? `SỬA SẢN PHẨM ${form.name}` : "TẠO SẢN PHẨM"}</h6>
        </div>

        <div className="mt-5 flex flex-col gap-4">
          <input
            type="text"
            placeholder="Tên sản phẩm"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="px-4 py-3 border border-gray-500 w-full outline-none rounded"
          />

          <textarea
            type="text"
            rows={3}
            placeholder="Mô tả"
            name="description"
            value={form.description}
            onChange={handleChange}
            className="px-4 py-3 border border-gray-500 w-full outline-none rounded"
          />

          <input
            type="number"
            placeholder="Giá"
            name="price"
            value={form.price}
            onChange={handleChange}
            className="px-4 py-3 border border-gray-500 w-full outline-none rounded"
          />

          <input
            type="number"
            placeholder="Phàn trăm giảm"
            name="salePercent"
            value={form.salePercent}
            onChange={handleChange}
            className="px-4 py-3 border border-gray-500 w-full outline-none rounded"
          />

          <input
            type="number"
            placeholder="Số lượng"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            className="px-4 py-3 border border-gray-500 w-full outline-none rounded"
          />

          <select
            name="categoryId"
            value={form.categoryId}
            onChange={handleChange}
            className="px-4 py-3 border border-gray-500 w-full outline-none rounded"
          >
            <option value="not_select">-- Chọn danh mục --</option>
            {data?.data.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>

          <div>
            <p className="font-semibold">Ảnh sản phẩm</p>

            {form.images.map((img, idx) => (
              <div key={idx}>
                <div className="flex items-center gap-2 mt-2">
                  <input
                    className="px-4 py-3 border border-gray-500 w-full outline-none rounded"
                    type="text"
                    placeholder={`Ảnh ${idx + 1}`}
                    value={img}
                    onChange={(e) => handleImageChange(idx, e.target.value)}
                  />
                  <button
                    onClick={() => handleRemoveImage(idx)}
                    className="cursor-pointer"
                  >
                    <img
                      className="w-10 p-1"
                      src={ico_delete}
                      alt="Icon Close"
                    />
                  </button>
                </div>

                {img && (
                  <div className="mt-2">
                    <img
                      className="w-40 h-40 object-cover rounded-md border border-gray-300"
                      src={img}
                      alt={`image-${idx + 1}`}
                    />
                  </div>
                )}
              </div>
            ))}

            <button
              onClick={handleAddImage}
              className="px-4 py-1 border border-blue-500 text-blue-500 font-mono rounded mt-2 hover:shadow-md shadow-blue-500 duration-300 cursor-pointer"
            >
              <span className="text-xl">+</span> THÊM ẢNH
            </button>
          </div>

          <div>
            <p className="font-semibold mb-2">Thuộc tính</p>

            <div className="flex gap-5">
              <input
                type="text"
                value={newAttr}
                placeholder="Tên thuộc tính (VD: color, size)"
                onChange={(e) => setNewAttr(e.target.value)}
                className="px-4 py-3 border border-gray-500 outline-none rounded w-fit"
              />

              <button
                onClick={handleAddAttr}
                className="px-4 py-3 border border-blue-500 text-blue-500 font-mono rounded mt-2 hover:shadow-md shadow-blue-500 duration-300 cursor-pointer"
              >
                <span className="text-xl">+</span> THÊM
              </button>
            </div>

            {Object.entries(form.attributes).map(([key, values]) => (
              <div key={key}>
                <div className="mt-3 flex items-center gap-2">
                  <p className="font-semibold text-sm">{key}</p>
                  <img
                    className="w-5 cursor-pointer"
                    src={ico_delete}
                    alt="Icon delete"
                    onClick={() => {
                      const updateAttributes = { ...form.attributes };
                      delete updateAttributes[key];
                      setForm((prev) => ({
                        ...prev,
                        attributes: updateAttributes,
                      }));
                    }}
                  />
                </div>

                <div className="mt-2">
                  <input
                    type="text"
                    placeholder={`Thêm ${key}`}
                    className="px-4 py-2 border border-gray-500 rounded text-sm outline-none"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAttrValueAdd(key, e.target.value);
                        e.target.value = "";
                      }
                    }}
                  />
                </div>

                <ul className="flex items-center gap-2 mt-1">
                  {values.map((value) => (
                    <li
                      key={value}
                      className="flex items-center gap-2 bg-gray-700 text-white px-3 py-1 text-sm rounded"
                    >
                      <p>{value}</p>
                      <img
                        className="w-5 cursor-pointer"
                        src={ico_remove}
                        alt="icon delete"
                        onClick={() => handleAttrValueDelete(key, value)}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <button
            onClick={hanldeCreateProduct}
            className={` text-white font-semibold py-1.5 rounded mt-3 cursor-pointer transition-all duration-300 flex justify-center ${
              isLoadding
                ? "bg-white border-2 border-blue-500"
                : "bg-blue-600 hover:bg-blue-800 border-2 border-blue-500 hover:border-blue-800"
            }`}
          >
            {isLoadding ? (
              <img className="w-5" src={icon_loadding} alt="icon_loadding" />
            ) : (
              <p>{id ? "XÁC NHẬN SỬA" : "TẠO SẢN PHẨM"}</p>
            )}
          </button>
          <button
            disabled={isLoadding}
            onClick={() => {
              setIsLoadding(false);
              navigate("/admin/product", {
                state: { shouldRefresh: true },
              });
              setForm({
                name: "",
                description: "",
                price: "",
                salePercent: "",
                images: [""],
                categoryId: "",
                amount: "",
                attributes: {},
              });
            }}
            className="bg-gray-500 text-white font-semibold py-2 rounded cursor-pointer hover:bg-gray-700 transition-all duration-300 "
          >
            HỦY
          </button>
        </div>
      </div>
    </>
  );
};

export default AddProduct;
