import React, { useContext, useState, useEffect } from 'react'
import { shopContext } from '../context/ShopContext'
import { assets } from '../assets/assets';
import { useLocation } from 'react-router-dom';

function SearchBar() {
    const {search, setSearch, showSearch, toggleSearch} = useContext(shopContext);
    const [visible, setVisible] = useState(false)
    const location = useLocation();
useEffect(()=>{
if (location.pathname.includes('collection')){
setVisible(true);
}
else {
setVisible(false)
}
}, [location])
 function handleOnChange(value) {
   setSearch(value.trim());
 }

  return showSearch && visible ? (
    <div className="border-b border-gray bg-gray-50 text-center">
      <div className="inline-flex items center justify-center border border-gray-400 px-5 py-2 my-5 mx-3 rounded-full w-3/4 sm:w-1/2 ">
        <input
          value={search}
          onChange={(e) => handleOnChange(e.target.value)}
          className="flex-1 outline-none bg-inherit text-sm"
          type="text"
          placeholder="Search"
        />
        <img className="w-4" src={assets.search_icon} alt="" />
      </div>
      <img
        onClick={() => toggleSearch()}
        className="inline w-3 cursor-pointer"
        src={assets.cross_icon}
        alt=""
      />
    </div>
  ) : null;
}

export default SearchBar
