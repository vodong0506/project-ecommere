import React, { useEffect, useState } from "react";
import {
  TextField,
  Button,
  IconButton,
  DialogContent,
  MenuItem,
  Typography,
  Paper,
} from "@mui/material";
import { Add, Delete } from "@mui/icons-material";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
// import {
//   createProducts,
//   updateProducts,
// } from "../../../services/product-management";
import useGetListCategory from "../../../hooks/useGetListCategory";
import { useNavigate, useSearchParams } from "react-router-dom";
import useGetDetailProduct from "../../../services/useGetDetailProduct";
import {
  createProducts,
  updateProducts,
} from "../../../services/product-management";

export default function CreateProduct() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  console.log(id, "id");

  const { detailProduct } = useGetDetailProduct(id);
  const { data } = useGetListCategory({
    page: 1,
    limit: 10,
  });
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
  console.log(detailProduct);

  const [newAttr, setNewAttr] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (index, value) => {
    const newImages = [...form.images];
    newImages[index] = value;
    setForm((prev) => ({ ...prev, images: newImages }));
  };

  const handleAddImage = () => {
    setForm((prev) => ({ ...prev, images: [...prev.images, ""] }));
  };

  const handleRemoveImage = (index) => {
    const newImages = [...form.images];
    newImages.splice(index, 1);
    setForm((prev) => ({ ...prev, images: newImages }));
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

  const handleAttrValueDelete = (key, chipToDelete) => {
    const updated = form.attributes[key].filter(
      (chip) => chip !== chipToDelete
    );
    setForm((prev) => ({
      ...prev,
      attributes: { ...prev.attributes, [key]: updated },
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
    const parsedForm = {
      ...form,
      amount: +form.amount,
      price: +form.price,
      salePercent: +form.salePercent,
    };
    console.log(id, "nghiemmmmmmm");

    if (id) {
      const changedFields = getChangedFields(initialForm, parsedForm);
      if (Object.keys(changedFields).length === 0) {
        console.log("Không có thay đổi nào.");
        return;
      }

      const res = await updateProducts(changedFields, id);
      if (res._id) {
        navigate("/admin/product", {
          state: { shouldRefresh: true },
        });
      }
    } else {
      const res = await createProducts(parsedForm);
      if (res._id) {
        navigate("/admin/product", {
          state: { shouldRefresh: true },
        });
      }
    }
  };

  useEffect(() => {
    if (detailProduct) {
      setForm(detailProduct);
      setInitialForm({
        ...detailProduct,
        amount: +detailProduct.amount,
        price: +detailProduct.price,
        salePercent: +detailProduct.salePercent,
      });
    }
  }, [detailProduct]);
  console.log(form, "formformformform", detailProduct, data?.data);

  return (
    <div className="space-y-4">
      <Typography variant="h6">
        {id ? `Sửa phẩm ${form.name}` : "Tạo sản phẩm"}
      </Typography>

      <TextField
        fullWidth
        label="Tên sản phẩm"
        name="name"
        value={form.name}
        onChange={handleChange}
      />
      <TextField
        fullWidth
        label="Mô tả"
        name="description"
        value={form.description}
        onChange={handleChange}
        multiline
        rows={3}
      />
      <TextField
        fullWidth
        type="number"
        label="Giá"
        name="price"
        value={form.price}
        onChange={handleChange}
      />
      <TextField
        fullWidth
        type="number"
        label="Phần trăm giảm"
        name="salePercent"
        value={form.salePercent}
        onChange={handleChange}
      />
      <TextField
        fullWidth
        type="number"
        label="Số lượng"
        name="amount"
        value={form.amount}
        onChange={handleChange}
      />

      <TextField
        fullWidth
        select
        label="Danh mục"
        name="categoryId"
        value={form.categoryId._id}
        onChange={handleChange}
      >
        {data?.data.map((cat) => (
          <MenuItem key={cat._id} value={cat._id}>
            {cat.name}
          </MenuItem>
        ))}
      </TextField>

      <div className="space-y-2">
        <Typography variant="subtitle1">Ảnh sản phẩm</Typography>
        {form.images.map((img, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <TextField
              fullWidth
              label={`Ảnh ${idx + 1}`}
              value={img}
              onChange={(e) => handleImageChange(idx, e.target.value)}
            />
            <IconButton onClick={() => handleRemoveImage(idx)}>
              <Delete />
            </IconButton>
          </div>
        ))}
        <Button onClick={handleAddImage} startIcon={<Add />} variant="outlined">
          Thêm ảnh
        </Button>
      </div>

      <div className="space-y-2">
        <Typography variant="subtitle1">Thuộc tính</Typography>
        <div className="flex gap-2">
          <TextField
            label="Tên thuộc tính (VD: color, size)"
            value={newAttr}
            onChange={(e) => setNewAttr(e.target.value)}
          />
          <Button
            onClick={handleAddAttr}
            variant="outlined"
            startIcon={<Add />}
          >
            Thêm
          </Button>
        </div>

        {Object.entries(form.attributes).map(([key, values]) => (
          <div key={key} className="space-y-1">
            <div className="flex items-center justify-between">
              <Typography variant="subtitle2">{key}</Typography>
              <IconButton
                size="small"
                color="error"
                onClick={() => {
                  const updatedAttributes = { ...form.attributes };
                  delete updatedAttributes[key];
                  setForm((prev) => ({
                    ...prev,
                    attributes: updatedAttributes,
                  }));
                }}
              >
                <Delete fontSize="small" />
              </IconButton>
            </div>

            <div className="flex gap-2">
              <TextField
                size="small"
                label={`Thêm ${key}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAttrValueAdd(key, e.target.value);
                    e.target.value = "";
                  }
                }}
              />
            </div>

            <Stack direction="row" spacing={1} className="flex-wrap">
              {values.map((val) => (
                <Chip
                  key={val}
                  label={val}
                  onDelete={() => handleAttrValueDelete(key, val)}
                />
              ))}
            </Stack>
          </div>
        ))}
      </div>

      <Button
        onClick={hanldeCreateProduct}
        fullWidth
        variant="contained"
        className="!mt-4"
        color="primary"
      >
        {id ? "Sửa sản phẩm" : "Thêm sản phẩm"}
      </Button>
    </div>
  );
}
