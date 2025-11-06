import React, { useState } from 'react';

const Shop = ({ products = [], wishlist = [], setWishlist = () => {}, cart = [], setCart = () => {} }) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter products by name or brand
  const filteredProducts = products.filter(product => {
    const name = typeof product.name === 'string' ? product.name : product.name?.title || '';
    const brand = typeof product.brand === 'string' ? product.brand : product.brand?.name || '';
    return (
      name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      brand.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  // ...keep all other Shop page logic and features here...

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-8">All Products</h2>
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2 border rounded"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-white rounded-lg shadow p-4">
            {/* Render product info here */}
            <img src={product.main_image ? `http://localhost:8000${product.main_image}` : ''} alt={typeof product.name === 'string' ? product.name : product.name?.title || 'Product'} className="w-full h-48 object-cover mb-2" />
            <h3 className="font-bold">{typeof product.name === 'string' ? product.name : product.name?.title || ''}</h3>
            <p className="text-gray-500">{typeof product.brand === 'string' ? product.brand : product.brand?.name || ''}</p>
            <p className="text-black font-semibold mt-2">{product.price ? `$${product.price}` : ''}</p>
            {/* Add to cart/wishlist buttons here if needed */}
          </div>
        ))}
      </div>
      {filteredProducts.length === 0 && (
        <div className="text-center text-gray-500 mt-8">No products found.</div>
      )}
    </div>
  );
};

export default Shop;