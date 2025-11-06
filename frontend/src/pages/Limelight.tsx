import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthPromptModal from '../components/AuthPromptModal';

type Product = {
  id: number;
  image: string;
  caption: string;
  name?: string | { title?: string };
  brand?: string | { name?: string };
  price?: number | string;
  main_image?: string; // Added main_image to the type
  source?: string; // Allow source for wishlist tagging
};

type LimelightProps = {
  products?: Product[];
  wishlist?: Product[];
  setWishlist?: React.Dispatch<React.SetStateAction<Product[]>>;
};

const Limelight: React.FC<LimelightProps> = ({ products = [], wishlist = [], setWishlist = () => {} }) => {
  const [showAuthPrompt, setShowAuthPrompt] = useState(false);

  const toggleWishlist = (item: Product) => {
    const token = localStorage.getItem('token');
    if (!token) {
      setShowAuthPrompt(true);
      return;
    }
    if (wishlist.some(w => w.id === item.id)) {
      setWishlist(wishlist.filter(w => w.id !== item.id));
    } else {
      setWishlist([...wishlist, { ...item, source: 'limelight' }]);
    }
  };

  return (
    <>
      <AuthPromptModal open={showAuthPrompt} onClose={() => setShowAuthPrompt(false)} />
    <section className="max-w-[1200px] mx-auto px-4 py-10">
      <div className="mb-6 flex items-center space-x-4">
        <div className="w-2 h-6 bg-purple-600 rounded"></div>
        <h2 className="text-3xl font-bold">In The Limelight</h2>
      </div>
      {products.length === 0 ? (
        <div className="text-center py-8 text-gray-500">Loading limelight products...</div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((item: Product) => (
            <Link key={item.id} to={`/limelight/${item.id}`} className="relative block">
              <img
                src={item.main_image ? `http://localhost:8000${item.main_image}` : ''}
                alt={typeof item.name === 'string' ? item.name : item.name?.title || 'Product'}
                className="w-full h-fit object-cover"
              />
              <button
                className="absolute top-2 right-2 bg-white rounded-full p-2 shadow"
                onClick={e => { e.preventDefault(); toggleWishlist(item); }}
              >
                <img
                  src={wishlist.some(w => w.id === item.id) ? "/icons/redheart.png" : "/icons/wishlist.svg"}
                  alt="wishlist"
                  className="w-6 h-6 transition-colors duration-200"
                />
              </button>
              <div className="p-4 flex flex-col justify-between h-full">
                <div className="font-bold text-lg">
                  <h3 className='flex justify-between items-center'>
                    {typeof item.name === 'string' ? item.name : item.name?.title || ''}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    {typeof item.brand === 'string' ? item.brand : item.brand?.name || ''}
                  </p>
                  <p className="text-black text-base font-semibold mt-2">
                    {item.price ? `₹${item.price}` : ''}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
    </>
  );
};

export default Limelight; 