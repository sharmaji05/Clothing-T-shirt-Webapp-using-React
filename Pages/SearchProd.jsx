import React from 'react';
import { useParams } from 'react-router-dom';
import { items } from '../context/Data';
import Product from '../components/Product';

const SearchProd = () => {
  const { term } = useParams();
  console.log(term)
  const searchProducts = items.filter(pro =>
    pro.title.toLowerCase().includes(term.toLowerCase())
  );

  return (
    <div>
      {searchProducts.length > 0 ? (
        <Product items={searchProducts} />
      ) : (
        <p className="text-center mt-5">No products found for "{term}".</p>
      )}
    </div>
  );
};

export default SearchProd;