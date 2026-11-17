import { createContext, useEffect, useState } from "react";
import { products } from "../assets/assets";
import { useSearchParams } from "react-router-dom";

export const shopContext = createContext();

const ShopContextProvider = (props) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currency = "$";
  const delivery_fee = 10;
  const [sideMenuOpen, setSideMenuOpen] = useState(false);
  const [search, setSearch] = useState('');

   const showSearch = searchParams.get('search') === 'true';
  function toggleSearch(){
    setSearchParams((prev)=>{
      if(showSearch){
        prev.delete('search');
      }else{
        prev.set('search', 'true')
      }
      return prev;
    })  
  }
 

  const value = {
    products,
    currency,
    delivery_fee,
    sideMenuOpen,
    setSideMenuOpen,
    search,
    setSearch,
    showSearch,
    toggleSearch
  };

  return (
    <shopContext.Provider value={value}>{props.children}</shopContext.Provider>
  );
};

export default ShopContextProvider;
