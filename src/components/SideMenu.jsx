import React, { useState, useContext, useEffect } from "react";
import { assets } from "../assets/assets";
import { shopContext } from "../context/ShopContext";
import { NavLink } from "react-router-dom";

function SideMenu({ menuItems }) {
  const { sideMenuOpen, setSideMenuOpen } = useContext(shopContext);

  return (
    <div>
      <div
        className={`bg-white absolute top-0 right-0 bottom-0 overflow-hidden transition-all ${sideMenuOpen ? "w-full" : "w-0"}`}
      >
        <div className="relative top-[85px] flex flex-col text-gray-600">
          <div
            onClick={() => setSideMenuOpen(false)}
            className="flex items-center p-3 gap-4 cursor-pointer bg-gray"
          >
            <img
              src={assets.dropdown_icon}
              className="h-4 rotate-180"
              alt="dropdown icon"
            />
            <p>Back</p>
          </div>
          {menuItems.map((item, index) => (
            <NavLink
              key={index}
              className="py-2 pl-6 border"
              to={item.redirectLink}
            >
              {item.name}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SideMenu;
