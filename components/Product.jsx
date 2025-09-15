import React, { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import ShopByCat from "./ShopByCat";
import DataContext from "../context/DataContext";
import { ToastContainer, toast, Bounce } from "react-toastify";

const Product = ({ items }) => {

  const{addToCart} = useContext(DataContext)
  const {pathname} = useLocation()
  console.log(useLocation())
  console.log(pathname)
  return (
    <>
    <ToastContainer/>
    {pathname =='/' && <ShopByCat/>}
    
      <div className="container my-5">
        <h1 className="text-center">Our Best Collection</h1>
        <div className="row d-flex justify-content-center align-items-center">
          {items.map((item) => (
            <div
              key={item.id}
              className="col-lg-3 col-md-6 my-3 d-flex justify-content-center"
            >
              <div
                className="card product-card text-center"
                style={{ width: "18rem" }}
              >
                <Link to={`/product/${item.id}`} className="image-container">
                  <img
                    src={item.imgSrc}
                    alt={item.title}
                    className="card-img-top"
                  />
                </Link>

                <div className="card-body text-center">
                  <h5 className="card-title">{item.title}</h5>
                  <p className="product-price"> ₹{item.price}</p>
                  <div className="button-container">
                    <button 
                    onClick={()=>addToCart(item.id,item.title,item.price,item.imgSrc)}
                    className="btn add-to-cart">🛒Add To Cart</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Product;
