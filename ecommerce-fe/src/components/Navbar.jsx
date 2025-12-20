import React, { useEffect, useRef, useState } from "react";
import logo from "../assets/logo.webp";
import icon_search from "../assets/ico_search.png";
import icon_bag from "../assets/ico_bag.png";
import icon_heart from "../assets/ico_heart.png";
import menu from "../assets/menu.png";
import icon_user from "../assets/ico_user.png";
import icon_profile from "../assets/profile.png";
import icon_login from "../assets/login.png";
import icon_register from "../assets/register.png";
import icon_setting from "../assets/setting.png";
import icon_logout from "../assets/logout.png";
import { Link, useNavigate } from "react-router-dom";
import NavbarResponsive from "./NavbarResponsive ";
import { useDispatch, useSelector } from "react-redux";
import { doLogout } from "../store/features/auth/authenSlice";

const Navbar = () => {
  const cartItem = useSelector((state) => state.cart.items);
  console.log(cartItem.length);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [slideMenu, setSlideMenu] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // dong khi nhan ben ngoai vung isOpen
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    dispatch(doLogout());
    if (doLogout()) {
      console.log("dang xuat thanh cong");
    }
    setIsOpen(!isOpen);
    navigate("/");
  };

  return (
    <>
      <div className="py-5 flex justify-between items-center shadow-xl xl:px-25 px-10 md:px-15 md:py-7 z-100 fixed top-0 w-full bg-white">
        {/* logo and search */}
        <div className="flex gap-15 items-center">
          <div className="flex items-center gap-7">
            <img
              className="w-5 xl:hidden cursor-pointer"
              src={menu}
              alt="icon menu"
              onClick={() => setSlideMenu(!slideMenu)}
            />
            <Link to={"/"}>
              <img className="md:w-35 w-30 h-6" src={logo} alt="logo image" />
            </Link>
          </div>

          <div className="relative">
            <input
              className="border-2 border-gray-500 px-12 py-1.5 rounded-4xl outline-none text-gray-700 w-110 hidden xl:block"
              type="text"
              placeholder="search..."
            />
            <img
              className="w-5 absolute top-1/4 left-5"
              src={icon_search}
              alt="icon search"
            />
          </div>
        </div>

        {/* item-pages in navbar */}
        <div className="hidden xl:block">
          <ul className="flex gap-10">
            <Link to={"/"}>
              <li className="font-norma center_bar py-1">Home</li>
            </Link>
            <li className="font-norma center_bar py-1">Shop</li>
            <Link to={"/products"}>
              <li className="font-norma center_bar py-1">Product</li>
            </Link>
            <li className="font-norma center_bar py-1">Blog</li>
            <li className="font-norma center_bar py-1">Fetuared</li>
          </ul>
        </div>

        {/* user & favories & bag */}
        <div className="flex items-center 2lx:gap-10 gap-5 md:gap-7">
          <div className="group relative hidden md:block">
            <div className="relative">
              <img
                className="w-5 cursor-pointer"
                src={icon_user}
                alt="icon user"
                onClick={() => setIsOpen(!isOpen)}
              />
              <div
                className={`absolute ${
                  user ? "bg-green-500" : "bg-red-500"
                } -top-2 left-4 h-2 w-2 rounded-full`}
              ></div>
            </div>

            <ul
              ref={dropdownRef}
              className={`bg-white shadow-2xl rounded-sm p-2 absolute top-12 -right-5 z-50 w-60 scale-0 transition-all duration-200 ease-in ${
                isOpen
                  ? "opacity-100 translate-y-0 translate-x-0 scale-100"
                  : "opacity-0 -translate-y-30 translate-x-20 scale-0"
              }`}
            >
              {/* Tam giác hướng lên */}
              <div className="absolute -top-2 right-6 w-0 h-0 border-l-8 border-r-8 border-b-8 border-transparent border-b-gray-200"></div>

              <Link to="/profile">
                <li
                  className="cursor-pointer hover:bg-blue-50 transition-all duration-300 py-2 rounded-md px-5 flex items-center gap-5"
                  onClick={() => setIsOpen(!isOpen)}
                >
                  {user ? (
                    <div
                      className={` bg-[rgb(239,236,232)] py-2 px-4 rounded-4xl`}
                    >
                      <p className="font-bold text-gray-500">
                        {user?.name?.charAt(0).toUpperCase()}
                      </p>
                    </div>
                  ) : (
                    <img
                      className="w-10"
                      src={icon_profile}
                      alt="icon profile"
                    />
                  )}
                  <p>{user ? user.name : "Profile"}</p>
                </li>
              </Link>

              <Link to="/admin">
                <li
                  className={`cursor-pointer hover:bg-blue-50 transition-all duration-300 py-2 rounded-md px-5 flex items-center gap-5 ${
                    user?.role === "ADMIN" ? "block" : "hidden"
                  }`}
                  onClick={() => setIsOpen(!isOpen)}
                >
                  <img className="w-10" src={icon_profile} alt="icon profile" />
                  <p>My Admin</p>
                </li>
              </Link>
              <div className="w-full h-0.5 bg-gray-500 rounded-4xl mt-1"></div>

              {user ? (
                <div className="mt-2">
                  <Link to="/">
                    <li
                      className="cursor-pointer hover:bg-blue-50 transition-all duration-300 py-2 rounded-md px-5 flex items-center gap-5 "
                      onClick={() => setIsOpen(!isOpen)}
                    >
                      <img
                        className="w-6"
                        src={icon_setting}
                        alt="icon setting"
                      />
                      <p>Setting</p>
                    </li>
                  </Link>

                  <li
                    className="cursor-pointer hover:bg-blue-50 transition-all duration-300 py-2 rounded-md px-5 flex items-center gap-5"
                    onClick={() => handleLogout()}
                  >
                    <img className="w-6" src={icon_logout} alt="icon logout" />
                    <p>Logout</p>
                  </li>
                </div>
              ) : (
                <div className="mt-2">
                  <Link to="/login">
                    <li
                      className="cursor-pointer hover:bg-blue-50 transition-all duration-300 py-2 rounded-md px-5 flex items-center gap-5 "
                      onClick={() => setIsOpen(!isOpen)}
                    >
                      <img className="w-6" src={icon_login} alt="icon login" />
                      <p>Loign</p>
                    </li>
                  </Link>
                  <Link to="/register">
                    <li
                      className="cursor-pointer hover:bg-blue-50 transition-all duration-300 py-2 rounded-md px-5 flex items-center gap-5"
                      onClick={() => setIsOpen(!isOpen)}
                    >
                      <img
                        className="w-6"
                        src={icon_register}
                        alt="icon register"
                      />
                      <p>Register</p>
                    </li>
                  </Link>
                </div>
              )}
            </ul>
          </div>

          {/* <div className="bg-orange-500 w-fit px-2.5 py-0.5 rounded-4xl hidden xl:block">
            <span className="font-bold text-white text-md">V</span>
          </div> */}
          <img
            className="w-5 cursor-pointer "
            src={icon_heart}
            alt="icon heart"
          />
          <Link to={"/shopping-cart"}>
            <div className="relative">
              <img
                className="w-5 cursor-pointer"
                src={icon_bag}
                alt="icon bag"
              />
              <div className="absolute -top-3 -right-4 bg-red-500 text-white px-2 py-0.5 text-sm rounded-full">
                {cartItem.length}
              </div>
            </div>
          </Link>
        </div>
      </div>

      <div>
        <NavbarResponsive
          slideMenu={slideMenu}
          setSlideMenu={setSlideMenu}
          user={user}
          handleLogout={handleLogout}
        />
      </div>
    </>
  );
};

export default Navbar;
