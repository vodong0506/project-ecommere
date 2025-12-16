import {
  Button,
  DialogContent,
  DialogTitle,
  Divider,
  Pagination,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import DialogCategory from "./DialogCategory";
import { useState } from "react";
import useGetListCategory from "../../../hooks/useGetListCategory";
import {
  getDetailCategories,
  removeCategories,
} from "../../../services/category-management";
const LIMIT_RECORD_PER_PAGE = 10;
export const CategoryManagement = () => {
  const { data, handleGetList /*isLoading*/ } = useGetListCategory({
    page: 1,
    limit: 10,
  });

  const [detailCategory, setDetailCategory] = useState(null);

  console.log(data, "data");

  const [isOpenCategory, setIsOpenCategory] = useState(false);

  const handleOpenCategory = () => {
    setIsOpenCategory(true);
  };
  const handleChangePage = async () => {};

  const handleRemoveCategory = async (id) => {
    const res = await removeCategories(id);
    console.log(res, "xxxxxxxxxx");
    if (res.status === 204) {
      handleGetList();
    }
  };

  const handleDetail = async (id) => {
    console.log(id);
    const res = await getDetailCategories(id);
    if (res.status === 200) {
      setIsOpenCategory(true);
      setDetailCategory(res.data);
    }
  };

  return (
    <div>
      <TableContainer>
        <div className="flex justify-end gap-3 pb-4">
          <Button variant="contained" onClick={handleOpenCategory}>
            Thêm
          </Button>
        </div>
        <Divider />
        <Table>
          <TableHead>
            <TableRow>
              <TableCell className="whitespace-nowrap p-3 text-base font-semibold text-text-sub">
                Tên danh mục
              </TableCell>
              <TableCell className="whitespace-nowrap p-3 text-base font-semibold text-text-sub">
                Hình ảnh
              </TableCell>
              <TableCell className="whitespace-nowrap p-3 text-base font-semibold text-text-sub">
                Mô tả
              </TableCell>
              <TableCell className="whitespace-nowrap p-3 text-base font-semibold text-text-sub">
                Thời gian tạo
              </TableCell>
              <TableCell className="whitespace-nowrap p-3 text-base font-semibold text-text-sub"></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data &&
              data.data.map((item) => {
                return (
                  <TableRow key={item._id}>
                    <TableCell>
                      {item.name} {item.id}
                    </TableCell>
                    <TableCell>
                      {item.image ? <img src={item.image} width={100} /> : "-"}
                    </TableCell>
                    <TableCell>
                      {item.description ? item.description : "-"}
                    </TableCell>
                    <TableCell>{item.createdAt}</TableCell>
                    <TableCell>
                      <Button onClick={() => handleRemoveCategory(item._id)}>
                        Xóa
                      </Button>
                      <Button onClick={() => handleDetail(item._id)}>
                        Sửa
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </TableContainer>
      {data && data.data.length ? (
        <div className="flex justify-between items-center px-3 py-5">
          <div className="j-text-xs">
            <span>
              Hiển thị danh mục thứ{" "}
              {((data?.page || 1) - 1) * LIMIT_RECORD_PER_PAGE + 1} đến{" "}
              {(data?.page || 1) < Math.ceil(data.total / LIMIT_RECORD_PER_PAGE)
                ? (data?.page || 1) * LIMIT_RECORD_PER_PAGE
                : data.total}{" "}
              trong tổng số {data.total}
            </span>
          </div>
          <Pagination
            page={data?.page || 1}
            onChange={handleChangePage}
            count={Math.ceil(data.total / LIMIT_RECORD_PER_PAGE)}
            shape="rounded"
          />
        </div>
      ) : (
        ""
      )}
      <DialogCategory
        open={isOpenCategory}
        onClose={() => {
          setIsOpenCategory(false);
          setDetailCategory(null);
        }}
        onSuccess={() => handleGetList()}
        detailCategory={detailCategory}
      />
    </div>
  );
};
