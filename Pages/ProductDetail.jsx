
import React, { useContext } from 'react';
import { items } from './../context/Data';
import Product from '../components/Product';
import { useParams } from 'react-router-dom';
import './ProductDetail.css'
import DataContext from '../context/DataContext';


const ProductDetail = () => {
  const{addToCart} = useContext(DataContext)
  console.log(addToCart)
  const { id } = useParams();
  const product = items.find(pro => String(pro.id) === id);
  console.log(product)

  if (!product) {
    return <p className="text-center mt-5">Product not found.</p>;
  }

  const relatedProd = items
    .filter(pro => pro.category === product.category && pro.id !== product.id)
    .slice(0, 3);

  return (
    <div>
      <div className="container my-5">
        <div className="product-detail-card d-flex gap-5">
          <div className="image-section">
            <img src={product.imgSrc} alt={product.title} className="product-image" />
          </div>
          <div className="info-section">
            <h3 className="product-title">{product.title}</h3>
            <p className="product-description">{product.description}</p>
            <p className="product-price">₹{product.price}</p>
            <button  onClick={()=>addToCart(product.id,product.title,product.price,product.imgSrc)} className="btn add-to-cart">🛒 Add to Cart</button>
          </div>
        </div>
      </div>

      {relatedProd.length > 0 && (
        <>
          <h2 className="text-center my-5">Related Products</h2>
          <Product items={relatedProd} />
        </>
      )}
    </div>
  );
};

export default ProductDetail;