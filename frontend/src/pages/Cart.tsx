import React from 'react';
import { Link } from 'react-router-dom';

type Product = {
  id: number;
  main_image?: string;
  image?: string;
  name?: string | { title?: string };
  brand?: string | { name?: string };
  price?: number | string;
  selectedSize?: string;
  selectedColor?: string;
  quantity?: number;
  source?: string; // Added source field
};

const Cart = ({ cart = [], setCart = () => {} }: {
  cart?: Product[];
  setCart?: React.Dispatch<React.SetStateAction<Product[]>>;
}) => {
  if (!cart.length) {
    return <div className="text-center py-8 text-gray-500">Your cart is empty.</div>;
  }
  return (
    <div className="max-w-[1200px] mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-8">My Cart</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cart.map((item, idx) => {
          let linkTo = '/limelight/' + item.id;
          if (item.source === 'men') linkTo = '/men-category/' + item.id;
          else if (item.source === 'women') linkTo = '/women-category/' + item.id;
          return (
            <Link key={idx} to={linkTo} className="overflow-hidden rounded-lg bg-white relative border shadow block">
              <img
                src={item.main_image ? `http://localhost:8000${item.main_image}` : (item.image ? `http://localhost:8000${item.image}` : '')}
                alt={typeof item.name === 'string' ? item.name : item.name?.title || 'Product'}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 flex flex-col gap-2">
                <div className="font-bold text-lg">
                  {typeof item.name === 'string' ? item.name : item.name?.title || ''}
                </div>
                <div className="text-gray-500 text-sm">
                  {typeof item.brand === 'string' ? item.brand : item.brand?.name || ''}
                </div>
                <div className="text-black text-base font-semibold">
                  {item.price ? `\u20b9${item.price}` : ''}
                </div>
                <div className="text-sm text-gray-700">
                  Size: <span className="font-semibold">{item.selectedSize || '-'}</span>
                </div>
                <div className="text-sm text-gray-700">
                  Color: <span className="inline-block w-4 h-4 rounded-full border ml-1 align-middle" style={{ backgroundColor: item.selectedColor || '#eee' }}></span>
                </div>
                <div className="text-sm text-gray-700">
                  Quantity: <span className="font-semibold">{item.quantity || 1}</span>
                </div>
                <button
                  className="mt-2 bg-red-500 text-white rounded px-2 py-1 text-xs shadow hover:bg-red-700"
                  onClick={e => { e.preventDefault(); setCart(cart.filter((_, i) => i !== idx)); }}
                >
                  Remove
                </button>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Cart; 