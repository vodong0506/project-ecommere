import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import menu from "../../assets/menu.png";
import category from "../../assets/category.png";
import ico_return from "../../assets/return.png";
import product_development from "../../assets/product-development.png";
import { Link } from "react-router-dom";

const LayoutAdmin = () => {
  const [extend, setExtend] = useState(false);
  const navigate = useNavigate();
  return (
    <>
      <header>
        <div
          className={`bg-gray-500 fixed top-0 flex items-center px-6 py-3 w-full gap-20 transition-all duration-300 ease-out overflow-hidden shadow-xl ${
            extend ? "pl-66" : ""
          }`}
        >
          <img
            className="w-5 cursor-pointer"
            src={extend ? ico_return : menu}
            alt="icon menu"
            onClick={() => setExtend(!extend)}
          />
          <div className="flex items-center justify-between w-full">
            <h1 className="text-3xl font-bold text-white">Admin</h1>
            <h1
              onClick={() => navigate("/")}
              className="text-sm font-light text-white cursor-pointer hover:underline"
            >
              Go to home
            </h1>
          </div>
        </div>
        <div
          className={`fixed top-15 left-0 bg-gray-400 h-full w-18 border-r-2 border-gray-500 transition-all duration-300 ease-out ${
            extend ? "w-80" : ""
          }`}
        >
          <ul>
            <Link to={""}>
              <li className="hover:bg-gray-900 cursor-pointer px-5 py-4 flex gap-6 items-center overflow-hidden hover:text-gray-500">
                <img
                  className="w-7 p-1 bg-white rounded-4xl"
                  src={category}
                  alt="icon catelory"
                />
                <p className={`text-white whitespace-nowrap`}>
                  Category Management
                </p>
              </li>
            </Link>
            <Link to={"product"}>
              <li className="hover:bg-gray-900 cursor-pointer px-5 py-4 flex gap-6 items-center overflow-hidden hover:text-gray-500">
                <img
                  className="w-7 p-1 bg-white rounded-4xl"
                  src={product_development}
                  alt="icon catelory"
                />
                <p className="text-white whitespace-nowrap">
                  Product Management
                </p>
              </li>
            </Link>
          </ul>
        </div>
      </header>
      <main
        className={`transition-all duration-300 ease-out mt-20 ${
          extend ? "pl-92 pr-15" : "pl-32 pr-15"
        }`}
      >
        <Outlet />
      </main>
    </>
  );
};

export default LayoutAdmin;
