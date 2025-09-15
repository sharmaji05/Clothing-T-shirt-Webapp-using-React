import React, { useState } from "react";
import DataContext from "./DataContext";
import { items } from "./Data";
import { ToastContainer, toast, Bounce } from "react-toastify";

const DataState = ({ children }) => {
  const [products, setProducts] = useState(items);
  const [cart, setcart] = useState([]);

  const addToCart = (id, title, price, imgSrc) => {
    const obj = { id, title, price, imgSrc };
    toast.success("Successfully Added", {
      position: "top-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
    setcart([...cart, obj]);
  };
  return (
    <DataContext.Provider value={{ products, setProducts, cart, setcart,addToCart }}>
      {children}
    </DataContext.Provider>
  );
};

export default DataState;
