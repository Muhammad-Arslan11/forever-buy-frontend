import React, { useContext, useState, useEffect } from "react";
import { shopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";

function Collections() {
  const { products, search, showSearch } = useContext(shopContext);
  const [showFilter, setShowFilter] = useState(true);
  const [filterProduct, setFilterProduct] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relavency");

  useEffect(() => {
    setFilterProduct(products);
  }, []);

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(category.filter((item) => item !== e.target.value));
    } else {
      setCategory((prev) => [...prev, e.target.value]);
    }
  };

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory(subCategory.filter((item) => item !== e.target.value));
    } else {
      setSubCategory((prev) => [...prev, e.target.value]);
    }
  };

  const productsFilter = () => {
    let filteredProducts = products.slice();
   
    if (showSearch && search) {
      filteredProducts = products.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (category.length > 0) {
      filteredProducts = filteredProducts.filter((item) =>
        category.includes(item.category),
      );
    }

    if (subCategory.length > 0) {
      filteredProducts = filteredProducts.filter((item) =>
        subCategory.includes(item.subCategory),
      );
    }
    setFilterProduct(filteredProducts);
  };

  const sortProduct = () => {
    let fpCopy = filterProduct.slice();

    switch (sortType) {
      case "low-high":
        setFilterProduct(fpCopy.sort((a, b) => a.price - b.price));
        break;
      case "high-low":
        setFilterProduct(fpCopy.sort((a, b) => b.price - a.price));
        break;

      default:
        productsFilter();
        break;
    }
  };
  useEffect(() => {
    productsFilter();
  }, [subCategory, category, search, showSearch]);

  useEffect(() => {
    sortProduct();
  }, [sortType]);

  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t">
      {/* Filter options */}
      <div className="min-w-60">
        <p
          onClick={() => setShowFilter(!showFilter)}
          className="my-2 text-xl flex items-center cursor-pointer gap-2"
        >
          FILTERS
          <img
            className={`h-3 sm:hidden ${showFilter ? "rotate-90" : ""}`}
            src={assets.dropdown_icon}
            alt="dropdown icon"
          />
        </p>
        {/* Category Filter*/}
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? "" : "hidden"}`}
        >
          <p className="mb-3 font-medium text-sm">CATEGORIES</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700"></div>
          <p className="flex gap-2">
            <input
              type="checkbox"
              className="w-3"
              value={"Men"}
              onChange={toggleCategory}
            />
            Men
          </p>
          <p className="flex gap-2">
            <input
              type="checkbox"
              className="w-3"
              value={"Women"}
              onChange={toggleCategory}
            />
            Women
          </p>
          <p className="flex gap-2">
            <input
              type="checkbox"
              className="w-3"
              value={"Kids"}
              onChange={toggleCategory}
            />
            Kids
          </p>
        </div>

        {/* Subcategory Filter*/}
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 my-5 ${showFilter ? "" : "hidden"}`}
        >
          <p className="mb-3 font-medium text-sm">TYPE</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700"></div>
          <p className="flex gap-2">
            <input
              type="checkbox"
              className="w-3"
              value={"Topwear"}
              onChange={toggleSubCategory}
            />
            Topwear
          </p>
          <p className="flex gap-2">
            <input
              type="checkbox"
              className="w-3"
              value={"Bottomwear"}
              onChange={toggleSubCategory}
            />
            Bottomwear
          </p>
          <p className="flex gap-2">
            <input
              type="checkbox"
              className="w-3"
              value={"Winterwear"}
              onChange={toggleSubCategory}
            />
            Winterwear
          </p>
        </div>
      </div>

      {/* right side */}
      <div className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <Title text1={"ALL"} text2={"Collections"} />
          {/* Product sort */}
          <select
            onChange={(e) => setSortType(e.target.value)}
            className="border-2 border-gray-300 text-sm px-2"
          >
            <option value="relavent">Sort by: Relavency</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>
        {/* map products */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
          {filterProduct.map((item, index) => (
            <ProductItem
              key={index}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Collections;
