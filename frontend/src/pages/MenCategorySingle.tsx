import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const MenCategorySingle = ({ categoryformen = [], cart = [], setCart = () => {}, wishlist = [], setWishlist = () => {}, user = null }: {
  categoryformen: any[];
  cart?: any[];
  setCart?: (cart: any[]) => void;
  wishlist?: any[];
  setWishlist?: (wishlist: any[]) => void;
  user?: any;
}) => {
  const { id } = useParams();
  const item = categoryformen.find((item: any) => String(item.id) === String(id));
  const [selectedImage, setSelectedImage] = useState(0);
  const [showLoginModal, setShowLoginModal] = useState(false);
  if (!item) return <div className="text-center py-8 text-gray-500">Item not found.</div>;

  // Like (wishlist) logic
  const isWishlisted = wishlist.some((prod: any) => prod.id === item.id);
  const toggleWishlist = () => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }
    if (isWishlisted) {
      setWishlist(wishlist.filter((prod: any) => prod.id !== item.id));
    } else {
      setWishlist([...wishlist, { ...item, source: 'men' }]);
    }
  };

  // Prepare images array for gallery
  const images: string[] = Array.isArray(item.images) && item.images.length > 0 ? item.images : (item.image ? [item.image] : []);

  // Add this if there is a handleAddToCart or similar function
  const handleAddToCart = () => {
    // Check if already in cart (by id and selected size/color)
    const exists = cart.some(
      (prod: any) => prod.id === item.id && prod.selectedSize === selectedSize && prod.selectedColor === selectedColor
    );
    if (!exists) {
      setCart([
        ...cart,
        {
          ...item,
          selectedSize,
          selectedColor,
          quantity: 1,
          source: 'men',
        },
      ]);
      alert('Added to cart!');
    } else {
      alert('This item is already in your cart.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white rounded-lg p-6 shadow-lg text-center">
            <div className="mb-4 text-lg font-semibold">Please log in or sign up to use the wishlist.</div>
            <div className="flex gap-4 justify-center">
              <Link to="/login" className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700">Login</Link>
              <Link to="/signup" className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300">Sign Up</Link>
            </div>
            <button className="mt-4 text-sm text-gray-500 hover:underline" onClick={() => setShowLoginModal(false)}>Cancel</button>
          </div>
        </div>
      )}
      <div className="relative">
        {/* Main Image */}
        <img
          src={`http://localhost:8000${images[selectedImage]}`}
          alt={item.title}
          className="w-fit h-fit object-cover rounded-lg mb-6"
        />
        {/* Like Button Overlay */}
        <button
          className="absolute top-4 left-4 bg-white rounded-full p-2 shadow hover:bg-gray-100 border border-gray-200 z-10"
          onClick={toggleWishlist}
          title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <img
            src={isWishlisted ? '/icons/redheart.png' : '/icons/heart.svg'}
            alt="like"
            className="w-7 h-7"
          />
        </button>
      </div>
      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 mb-6">
          {images.map((img, idx) => (
            <img
              key={idx}
              src={`http://localhost:8000${img}`}
              alt={`thumb-${idx}`}
              className={`w-16 h-16 object-cover rounded cursor-pointer border-2 ${selectedImage === idx ? 'border-purple-600' : 'border-transparent'}`}
              onClick={() => setSelectedImage(idx)}
            />
          ))}
        </div>
      )}
      <h2 className="text-3xl font-bold mb-4">{item.title}</h2>
      <div className="text-lg text-gray-700 mb-2">Category: {item.category?.name || ''}</div>
      {/* Add more details as needed */}

      {/* More Items from this Category */}
      <div className="mt-12">
        <h3 className="text-2xl font-semibold mb-4">More from this category</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {categoryformen.filter((prod: any) => prod.id !== item.id).slice(0, 8).map((prod: any) => (
            <Link
              key={prod.id}
              to={`/men-category/${prod.id}`}
              className="block overflow-hidden rounded-lg bg-white shadow hover:shadow-lg transition-all duration-300"
            >
              <img
                src={`http://localhost:8000${Array.isArray(prod.images) && prod.images.length > 0 ? prod.images[0] : prod.image}`}
                alt={prod.title}
                className="w-fit h-full object-cover"
              />
              <div className="p-2 text-center font-medium text-gray-800">{prod.title}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MenCategorySingle; 