import React from 'react';
import { Link } from 'react-router-dom';

// Define the Product type (should match Home.tsx)
type Product = {
  id: number;
  image: string;
  caption: string;
  name?: string | { title?: string };
  brand?: string | { name?: string };
  price?: number | string;
  main_image?: string;
  source?: string; // Added source for category links
};

const Wishlist = ({ wishlist = [], setWishlist = () => {} }: {
  wishlist?: Product[];
  setWishlist?: React.Dispatch<React.SetStateAction<Product[]>>;
}) => {
  if (!wishlist.length) {
    return <div className="text-center py-8 text-gray-500">No items in wishlist.</div>;
  }
  return (
    <div className="max-w-[1200px] mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-8">My Wishlist</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {wishlist.map(item => {
          let linkTo = '/limelight/' + item.id;
          if (item.source === 'men') linkTo = '/men-category/' + item.id;
          else if (item.source === 'women') linkTo = '/women-category/' + item.id;
          return (
            <Link key={item.id} to={linkTo} className="overflow-hidden rounded-lg bg-white relative block">
              <img
                src={item.main_image ? `http://localhost:8000${item.main_image}` : (item.image ? `http://localhost:8000${item.image}` : '')}
                alt={typeof item.name === 'string' ? item.name : item.name?.title || 'Product'}
                className="w-full h-fit object-cover"
              />
              <div className="p-4 flex flex-col justify-between h-full">
                <div className="font-bold text-lg">
                  <h3 className='flex justify-between items-center'>
                    {typeof item.name === 'string' ? item.name : item.name?.title || ''}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    {typeof item.brand === 'string' ? item.brand : item.brand?.name || ''}
                  </p>
                  <p className="text-black text-base font-semibold mt-2">
                    {item.price ? `\u20b9${item.price}` : ''}
                  </p>
                </div>
              </div>
              <button
                className="absolute top-2 right-2 bg-red-500 text-white rounded px-2 py-1 text-xs shadow hover:bg-red-700"
                onClick={e => { e.preventDefault(); setWishlist(wishlist.filter(w => w.id !== item.id)); }}
              >
                Remove
              </button>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Wishlist; 