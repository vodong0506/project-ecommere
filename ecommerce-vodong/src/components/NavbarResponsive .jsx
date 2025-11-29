import React, { useEffect, useRef, useState } from "react";
import logo from "../assets/logo.webp";
import close from "../assets/close.png";
import search from "../assets/ico_search.png";
import profile from "../assets/profile.png";
import { Link } from "react-router-dom";

const NavbarResponsive = (props) => {
  const { slideMenu, setSlideMenu } = props;
  const dropdownRef = useRef(null);
  const [slideSearch, setSlideSearch] = useState(false);

  // dong khi nhan ben ngoai vung isOpen
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setSlideSearch(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [setSlideSearch]);

  return (
    <>
      <div
        className={`w-full h-full fixed top-0 bg-gray-200 z-101 transition-all duration-300 ease-in-out px-8 py-5 ${
          slideMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* logo and close */}
        <div className="flex items-center justify-between">
          <Link to={"/"}>
            <img className="w-35 cursor-pointer" src={logo} alt="icon logo" />
          </Link>
          <img
            className="w-8 cursor-pointer"
            src={close}
            alt="icon close"
            onClick={() => setSlideMenu(false)}
          />
        </div>
        {/* Search */}
        <div
          className="border border-gray-500 rounded-3xl px-3 py-2 bg-white mt-8 relative cursor-pointer"
          onClick={() => setSlideSearch(true)}
        >
          <p>Search...</p>
          <img
            src={search}
            alt="icon search"
            className="w-5 absolute top-1/4 right-5"
          />
          {/* Profile */}
        </div>
        <div className="mt-10 w-full bg-white rounded-2xl p-3 flex items-center gap-5 cursor-pointer">
          <img src={profile} alt="icon profile" className="w-10" />
          <p className="text-xl font-mono">Profile</p>
        </div>
      </div>
      {/* Slide Search */}
      <div
        className={`fixed top-0 w-full h-full bg-black/50 transition-all duration-300 z-102 ${
          slideSearch ? "translate-y-0 shadow-2xl" : "-translate-y-full"
        }`}
      >
        <div ref={dropdownRef} className="bg-white px-5 py-5">
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="w-full px-3 py-2 rounded-xl border border-gray-500 outline-none text-gray-500"
            />
            <img
              src={search}
              alt="icon search"
              className="w-5 absolute top-1/4 right-5 cursor-pointer"
            />
          </div>
          <div className="mt-5">
            <h3 className="text-xl font-bold text-gray-500">
              Từ khóa tìm kiếm nổi bật
            </h3>
            <ul className="flex items-center flex-wrap gap-3 mt-5">
              <li className="border border-gray-500 rounded-md font-semibold text-gray-500 p-2 w-fit cursor-pointer">
                Áo thun
              </li>
              <li className="border border-gray-500 rounded-md font-semibold text-gray-500 p-2 w-fit cursor-pointer">
                Áo polo
              </li>
              <li className="border border-gray-500 rounded-md font-semibold text-gray-500 p-2 w-fit cursor-pointer">
                Áo khoác
              </li>
              <li className="border border-gray-500 rounded-md font-semibold text-gray-500 p-2 w-fit cursor-pointer">
                Quần tây
              </li>
              <li className="border border-gray-500 rounded-md font-semibold text-gray-500 p-2 w-fit cursor-pointer">
                Áo len
              </li>
              <li className="border border-gray-500 rounded-md font-semibold text-gray-500 p-2 w-fit cursor-pointer">
                Quần short
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default NavbarResponsive;
