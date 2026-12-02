import { createContext, useEffect, useState } from "react";
import { products } from "../assets/assets";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";

export const shopContext = createContext();

const ShopContextProvider = (props) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currency = "$";
  const delivery_fee = 10;
  const [sideMenuOpen, setSideMenuOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [cartItems, setCartItems] = useState({});

  const addToCart = (itemId, size) => {
    if (!size) {
      toast.error("please select size!");
      return;
    }

    let cartData = structuredClone(cartItems);
    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        //  if item exists with same size then increase size by 1
        cartData[itemId][size] += 1;
      } else {
        // else add size in the cart
        cartData[itemId][size] = 1;
      }
    } else {
      // else add item and size in the cart
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }
    setCartItems(cartData);
  };
  const getTotalCartItemsCount = () => {
    let totalItemsCount = 0;
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        try {
          if (cartItems[items][item] > 0) {
            totalItemsCount += cartItems[items][item];
          }
        } catch (error) {}
      }
    }
    return totalItemsCount;
  };

  const getTotalCartAmount = () => {
    let totalCartAmount = 0;
    for (const items in cartItems) {
      const productInfo = products.find((product) => product._id === items);
      for (const item in cartItems[items]) {
        try {
          if (cartItems[items][item] > 0) {
            console.log(cartItems);
            totalCartAmount += productInfo.price * cartItems[items][item];
          }
        } catch (error) {}
      }
    }
    console.log("===", totalCartAmount);
    return totalCartAmount;
  };

  const updateQuantity = async (itemId, size, quantity) => {
    let cartData = structuredClone(cartItems);
    cartData[itemId][size] = quantity;
    setCartItems(cartData);
  };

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
    toggleSearch,
    cartItems,
    addToCart,
    getTotalCartItemsCount,
    updateQuantity,
    getTotalCartAmount,
  };

  return (
    <shopContext.Provider value={value}>{props.children}</shopContext.Provider>
  );
};

export default ShopContextProvider;
