import * as React from "react";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import { CircularProgress, TextField } from "@mui/material";
import { toSlug } from "../../../libs/utils/toSlug";
import {
  createCategories,
  updateCategories,
} from "../../../services/category-management";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1),
  },
}));

export default function DialogCategory({
  open,
  onClose,
  onSuccess,
  detailCategory,
}) {
  const [formCategory, setFormCategory] = React.useState({
    name: "",
    description: "",
    image: "",
  });
  const [isLoading, setIsLoading] = React.useState(false);

  const handleClose = () => {
    onClose();
    setFormCategory({
      name: "",
      description: "",
      image: "",
    });
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(value, "xxxxxxxxxxxx");
    setFormCategory((oldData) => ({
      ...oldData,
      [name]: value,
    }));
  };
  console.log(formCategory, "formCategory");
  const handleAddCategory = async () => {
    setIsLoading(true);
    const data = {
      ...formCategory,
      slug: toSlug(formCategory.name),
    };
    if (detailCategory && detailCategory._id) {
      const res = await updateCategories(detailCategory._id);
      console.log(res, "resresres");
      setIsLoading(false);
      onSuccess();
      handleClose();
    } else {
      const res = await createCategories(data);
      if (res.status === 201) {
        setIsLoading(false);
        onSuccess();
        handleClose();
      }
    }

    console.log(res, "xxxxxx");
  };

  React.useEffect(() => {
    if (detailCategory && open) {
      setFormCategory(detailCategory);
    }
  }, [detailCategory]);
  console.log(detailCategory, "detailCategory");

  return (
    <React.Fragment>
      <BootstrapDialog
        // onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
      >
        <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
          {detailCategory && detailCategory._id
            ? "Sửa danh mục"
            : "Thêm danh mục"}
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={(theme) => ({
            position: "absolute",
            right: 8,
            top: 8,
            color: theme.palette.grey[500],
          })}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent dividers>
          <div className="flex flex-col gap-3 w-96">
            <TextField
              fullWidth
              label="Tên danh mục"
              name="name"
              value={formCategory.name}
              onChange={handleChange}
              required
            />
            <TextField
              disabled
              fullWidth
              label="Slug"
              name="slug"
              value={toSlug(formCategory.name)}
              onChange={handleChange}
              required
            />
            <TextField
              fullWidth
              label="Mô tả"
              name="description"
              value={formCategory.description}
              onChange={handleChange}
              multiline
              rows={3}
            />

            <TextField
              fullWidth
              label="Link ảnh"
              name="image"
              value={formCategory.image}
              onChange={handleChange}
              required
            />
            {formCategory.image && (
              <div className="mt-2">
                <img
                  src={formCategory.image}
                  alt="preview"
                  className="h-32 object-cover rounded border"
                />
              </div>
            )}
          </div>
        </DialogContent>
        <DialogActions>
          <Button
            sx={{
              color: "gray",
            }}
            autoFocus
            onClick={handleClose}
            variant="text"
            className={`${isLoading ? "bg-gray-50" : ""}`}
          >
            Quay lại
          </Button>
          <Button
            disabled={isLoading}
            autoFocus
            onClick={handleAddCategory}
            variant="contained"
          >
            {isLoading ? <CircularProgress size={20} /> : ""}{" "}
            {detailCategory && detailCategory._id ? "Sửa" : "Thêm"}
          </Button>
        </DialogActions>
      </BootstrapDialog>
    </React.Fragment>
  );
}
