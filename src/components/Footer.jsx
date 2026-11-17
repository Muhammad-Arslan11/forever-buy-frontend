import React from "react";
import { assets } from "../assets/assets";

function Footer() {
  return (
    <div>
      <div className="flex flex-col justify-center gap-14 my-10 mt-40 text-sm">
        <div>
          <div className="flex justify-center sm:justify-start">
            <img src={assets.logo} alt="logo" className="mb-5 w-32" />
          </div>
          <p className="w-full md:w-2/3 text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Et, hic.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda
            officiis velit beatae quam expedita aliquam sequi quia rerum soluta,
            ipsam vero voluptatum adipisci sint explicabo error qui incidunt
            debitis nesciunt!
          </p>
        </div>

        <div className="flex flex-col items-center sm:flex-start sm:items-start">
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className="flex flex-col items-center sm:flex-start sm:items-start">
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>+1-233-4567</li>
            <li>contact@foreveryou.com</li>
          </ul>
        </div>
      </div>
      <div>
        <hr />
        <p className="py-5 text-sm text-center">
          Copyright 2026@forever.com-All rights are reserved.
        </p>
      </div>
    </div>
  );
}

export default Footer;
