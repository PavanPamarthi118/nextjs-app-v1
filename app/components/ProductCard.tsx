'use client';

import AddToCart from './AddToCart';

const ProductCard = () => {
  return (
    <div className='p-5 my-5 bg-sky-200 text-xl hover:bg-sky-500'>
      <AddToCart />
    </div>
  );
};

export default ProductCard;
