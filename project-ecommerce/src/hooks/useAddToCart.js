import { useNavigate } from "react-router-dom";
import { addToCart } from "../services/cart-services";
import { setCart } from "../store/features/cart/cartSlice";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";

export const useAddToCart = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleAddToCart = async (productId, quantity,name) => {
    if (!user) {
      navigate("/login");
      return;
    }
    try {
      console.log(user, "user");
      const res = await addToCart(productId, quantity);
      console.log(res, "resres");
      if (res.status === 201) {
        dispatch(setCart(res.data.items));
        toast.success(`Thêm sản phẩm ${name} thành công`,{
            position:"top-center",
            autoClose:500,
            // hideProgressBar: true,
        });
      }
    } catch (error) {}
  };
  return { handleAddToCart };
};
