
import React, { useContext } from "react";
import DataContext from "../context/DataContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart,setcart } = useContext(DataContext);
  console.log(cart)

  const total = cart.reduce((sum, item) => sum + parseInt(item.price), 0);

  return (
    <div className="container my-5">
      {cart.length === 0 ? (
        <div className="text-center">
          <h1>Your Cart is Empty</h1>
          <Link to="/" className="btn btn-warning btn-lg mt-3">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div>
          <h1 className="mb-4 text-center">Your Cart</h1>
          <div className="row d-flex justify-content-center">
            {cart.map((product) => (
              <div key={product.id} className="col-lg-8 col-md-10 my-3">
                <div className="card cart-card shadow-sm">
                  <div className="row g-0 align-items-center">
                    <div className="col-md-4 d-flex justify-content-center">
                      <img
                        src={product.imgSrc}
                        alt={product.title || "Product image"}
                        className="cart-img img-fluid"
                      />
                    </div>
                    <div className="col-md-8">
                      <div className="card-body text-center">
                        <h3 className="product-title">{product.title}</h3>
                        <p className="product-description">
                          {product.description}
                        </p>
                        <p className="product-price fw-bold">
                          ₹{product.price}
                        </p>
                        <button className="btn btn-success">
                          🛒 Buy Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center my-2">
           <button className="btn btn-warning mx-2">Check Out</button>
           <button onClick={()=>setcart([])} className="btn btn-danger mx-2">Clear Cart</button>
          </div>

          {/* Optional: Total Price */}
          <div className="text-end mt-4">
            <h4 className="fw-bold">Total: ₹{total}</h4>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;