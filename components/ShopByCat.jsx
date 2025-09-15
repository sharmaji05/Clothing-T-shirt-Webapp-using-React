import React, { useContext, useState } from "react";
import { GiClothes } from "react-icons/gi";
import { MdWindow } from "react-icons/md";
import DataContext from "../context/DataContext";
import { items } from "../context/Data";

const categories = [
  { name: "All Products", icons: <MdWindow /> },
  { name: "T-Shirts", icons: <GiClothes /> },
];
const priceRange = [200, 300, 400, 500, 600, 700, 800];
const ShopByCat = () => {
  const { setProducts } = useContext(DataContext);
  const [selectPrice, setSelectPrice] = useState(500);

  const filterByCategory = (cat)=>{
    if(cat == "All Products"){
      setProducts(items)
      return
    }
    setProducts(items.filter(pro=>pro.category.toLowerCase()==cat.toLowerCase()))
  }

  const filterByPrice = (pric)=>{
    setProducts(items.filter(pro =>pro.price <= pric))
    setSelectPrice(pric)
  }

  return (
    <>
      <div className="container bg-dark text-light my-4 p-4 rounded">
        <h3 className="text-center mb-3">Filter Products</h3>
        <div className="d-flex flex-wrap justify-content-center align-items-center gap-3 mb-4">
          {categories.map(({ name, icons }) => (
            <div
              key={name}
              className="d-flex align-items-center gap-2 px-3 py-2 rounded bg-secondary text-light fw-bold"
              style={{cursor:'pointer'}}
              onClick={()=>filterByCategory(name)}
            >
              {icons} <span>{name}</span>
            </div>
          ))}
        </div>
        <div className="d-flex flex-wrap justify-content-center gap-3">{priceRange.map((value)=><span key={value} 
        className= {`badge p-3 fw-bold ${selectPrice == value ? "bg-warning text-dark" :"bg-light text-dark"}`}
        style={{cursor:'pointer', fontSize:"1rem", borderRadius:'10px'}}
        onClick={()=>filterByPrice(value)}
        >
          ₹{value}
        </span>)}

        </div>
      </div>
    </>
  );
};

export default ShopByCat;
