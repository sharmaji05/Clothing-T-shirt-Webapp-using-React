
import React from 'react';
import { useParams } from 'react-router-dom';

import { items } from '../context/Data';
import Product from '../components/Product';

const ProdByCat = () => {
  const { cat } = useParams();
  const productByCategory = items.filter(
    (pro) => pro.category.toLowerCase() === cat.toLowerCase()
  );

  return (
    <div>
      {productByCategory.length > 0 ? (
        <Product items={productByCategory} />
      ) : (
        <p className="text-center mt-5">No products found for category: {cat}</p>
      )}
    </div>
  );
};

export default ProdByCat;