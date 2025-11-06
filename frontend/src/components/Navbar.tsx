import React, { useEffect, useState } from 'react';
import { Search, User, ShoppingBag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { getUser } from '../utilis/api';

type Category = {
  id: number;
  name: string;
};

type NavbarProps = {
  categorys: Category[];
  wishlist?: any[];
  cart?: any[];
  user?: { username: string; first_name?: string; last_name?: string } | null;
  onLogout?: () => void;
  products?: any[]; // Added products prop
};

type Product = {
  id: number;
  name: string;
  brand: string;
  category: string;
  main_image: string;
  image: string;
};

export default function EuphoriaHeader({ categorys, wishlist = [], cart = [], user = null, onLogout, products = [] }: NavbarProps) {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      getUser(token)
        .then(res => setUser(res.data))
        .catch(() => setUser(null));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/login');
  };

  function getInitials(username: string) {
    return username ? username[0].toUpperCase() : '';
  }

  const [isOpen, setIsOpen] = useState(false);

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };
  
  // Search state
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredResults, setFilteredResults] = useState<Product[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  useEffect(() => {
    if (searchTerm.trim() && products && products.length > 0) {
      const term = searchTerm.toLowerCase();
      const results = products.filter(item => {
        const name = typeof item.name === 'string' ? item.name : item.name?.title || '';
        const brand = typeof item.brand === 'string' ? item.brand : item.brand?.name || '';
        return (
          name.toLowerCase().includes(term) ||
          brand.toLowerCase().includes(term) ||
          (item.category && item.category.toLowerCase().includes(term))
        );
      });
      setFilteredResults(results);
    } else {
      setFilteredResults([]);
    }
  }, [searchTerm, products]);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 py-4 px-6 z-50 ">
      {/*Logo toggle button vision on mobile screens */}
      <nav className='flex justify-between items-center max-w-[1200px] mx-auto'>
        <div className='lg:hidden flex justify-between items-center w-full'>
        <span className='text-lg font-bold'><h1 className="text-2xl font-bold text-gray-900 italic"><a href="/"><img src="/icons/Euphoria_black.svg" alt="logo" /></a></h1></span>
          <button className='flex flex-col gap-1 text-gray-600 hover:text-gray-900 z-100' onClick={toggleNavbar}>
            <span className='bg-black rounded w-4 h-1'></span>
            <span className='bg-black rounded w-4 h-1'></span>
            <span className='bg-black rounded w-4 h-1'></span>
          </button>
        </div>
        {/* Desktop Navbar */}
        <div className="hidden lg:flex items-center w-full">
          {/* Logo */}
          <div className="flex-shrink-0 mr-8">
            <h1 className="text-2xl font-bold text-gray-900 italic"><a href="/"><img src="/icons/Euphoria_black.svg" alt="logo" /></a></h1>
          </div>

          {/* Navigation Menu */}
          <ul className="flex-1 flex justify-center xl:space-x-12">
            <li className="text-[#807D7E] hover:text-black px-3 py-2 text-sm font-medium">
              <Link to="/shop">Shop</Link>
            </li>
            <li className="text-[#807D7E] hover:text-black px-3 py-2 text-sm font-medium">
              <Link to="/men">Men</Link>
            </li>
            <li className="text-[#807D7E] hover:text-black px-3 py-2 text-sm font-medium">
              <Link to="/women">Women</Link>
            </li>
            <li className="text-[#807D7E] hover:text-black px-3 py-2 text-sm font-medium">
              <Link to="#">Combos</Link>
            </li>
            <li className="text-[#807D7E] hover:text-black px-3 py-2 text-sm font-medium">
              <Link to="#">Joggers</Link>
            </li>
          </ul>

          {/* Search Bar and Action Icons */}
          <div className="flex items-center ml-8 relative">
            <div className="max-w-xs w-48 mr-4 relative">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 150)}
                  className="block w-full pl-10 pr-3 py-2 rounded-md leading-5 bg-[#F6F6F6] placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
                {/* Dropdown Results */}
                {searchTerm && searchFocused && (
                  <div className="absolute left-0 right-0 mt-1 bg-white border border-gray-200 rounded shadow-lg z-50 max-h-60 overflow-y-auto">
                    {filteredResults.length > 0 ? (
                      filteredResults.map(item => {
                        const name = typeof item.name === 'string' ? item.name : item.name?.title || '';
                        const brand = typeof item.brand === 'string' ? item.brand : item.brand?.name || '';
                        return (
                          <div
                            key={item.id}
                            className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 cursor-pointer"
                            onMouseDown={() => {
                              setShowDropdown(false);
                              setSearchTerm('');
                              setSearchFocused(false);
                              // Navigate to product detail page (adjust route as needed)
                              if (item.category === 'men') {
                                navigate(`/men-category/${item.id}`);
                              } else if (item.category === 'women') {
                                navigate(`/women-category/${item.id}`);
                              } else {
                                navigate(`/limelight/${item.id}`);
                              }
                            }}
                          >
                            <img
                              src={item.main_image ? `http://localhost:8000${item.main_image}` : item.image ? `http://localhost:8000${item.image}` : '/icons/Euphoria_black.svg'}
                              alt={name}
                              className="w-8 h-8 object-cover rounded"
                            />
                            <div>
                              <div className="font-semibold text-sm">{name}</div>
                              <div className="text-xs text-gray-500">{brand}</div>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="px-3 py-2 text-gray-500 text-sm">No items found</div>
                    )}
                  </div>
                )}
              </div>
            </div>
            {/* Action Icons */}
            <div className="flex items-center space-x-4">
              <Link to="/wishlist" className="relative p-2 text-gray-600 bg-[#F6F6F6] rounded hover:text-red-500">
                <img src="/icons/wishlist.svg" alt="wishlist" className="h-5 w-5" />
                {wishlist && wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-xs px-1">
                    {wishlist.length}
                  </span>
                )}
              </Link>
              <Link to="/cart" className="relative p-2 text-gray-600 bg-[#F6F6F6] rounded hover:text-indigo-600">
                <ShoppingBag className="h-5 w-5" />
                {cart && cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-indigo-600 text-white rounded-full text-xs px-1">
                    {cart.length}
                  </span>
                )}
              </Link>
              {user ? (
                <div className="flex items-center gap-2">
                  <span className="p-2 bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                    {getInitials(user.username)}
                  </span>
                  <button onClick={onLogout} className="text-sm text-gray-600 hover:text-red-500">Logout</button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    className="p-2 text-gray-600 bg-[#F6F6F6] hover:bg-gray-300 rounded hover:text-purple-600"
                    onClick={() => navigate('/signup')}
                  >
                    Sign Up
                  </button>
                  <button
                    className="p-2 text-gray-600 bg-[#F6F6F6] hover:bg-gray-300 rounded hover:text-purple-600"
                    onClick={() => navigate('/login')}
                  >
                    Login
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* Mobile Menu Overlay */}
        {isOpen && (
          <div className="fixed inset-0 z-50 flex">
            {/* Overlay */}
            <div className="fixed inset-0 bg-black opacity-30" onClick={toggleNavbar}></div>
            {/* Menu */}
            <div className="relative bg-white w-3/4 max-w-xs h-full shadow-lg p-6 flex flex-col ml-auto right-0">
              <button className="self-end mb-4" onClick={toggleNavbar}>
                <span className="text-2xl">&times;</span>
              </button>
              {/* Navigation Menu */}
              <ul className="flex flex-col space-y-4 mb-6">
                <li className="text-gray-900 hover:text-gray-600 px-3 py-2 text-base font-medium">
                  <Link to="/shop" onClick={toggleNavbar}>Shop</Link>
                </li>
                <li className="text-gray-900 hover:text-gray-600 px-3 py-2 text-base font-medium">
                  <Link to="/men" onClick={toggleNavbar}>Men</Link>
                </li>
                <li className="text-gray-900 hover:text-gray-600 px-3 py-2 text-base font-medium">
                  <Link to="/women" onClick={toggleNavbar}>Women</Link>
                </li>
              </ul>
              {/* Search Bar */}
              <div className="mb-6 relative">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setTimeout(() => setSearchFocused(false), 150)}
                    className="block w-full pl-10 pr-3 py-2 border rounded-md bg-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  />
                  {/* Dropdown Results for mobile */}
                  {searchTerm && searchFocused && (
                    <div className="absolute left-0 right-0 mt-1 bg-white border border-gray-200 rounded shadow-lg z-50 max-h-60 overflow-y-auto">
                      {filteredResults.length > 0 ? (
                        filteredResults.map(item => {
                          const name = typeof item.name === 'string' ? item.name : item.name?.title || '';
                          const brand = typeof item.brand === 'string' ? item.brand : item.brand?.name || '';
                          return (
                            <div
                              key={item.id}
                              className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 cursor-pointer"
                              onMouseDown={() => {
                                setShowDropdown(false);
                                setSearchTerm('');
                                setSearchFocused(false);
                                setIsOpen(false);
                                // Navigate to product detail page (adjust route as needed)
                                if (item.category === 'men') {
                                  navigate(`/men-category/${item.id}`);
                                } else if (item.category === 'women') {
                                  navigate(`/women-category/${item.id}`);
                                } else {
                                  navigate(`/limelight/${item.id}`);
                                }
                              }}
                            >
                              <img
                                src={item.main_image ? `http://localhost:8000${item.main_image}` : item.image ? `http://localhost:8000${item.image}` : '/icons/Euphoria_black.svg'}
                                alt={name}
                                className="w-8 h-8 object-cover rounded"
                              />
                              <div>
                                <div className="font-semibold text-sm">{name}</div>
                                <div className="text-xs text-gray-500">{brand}</div>
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <div className="px-3 py-2 text-gray-500 text-sm">No items found</div>
                      )}
                    </div>
                  )}
                </div>
              </div>
              {/* Action Icons */}
              <div className="flex items-center space-x-4 mb-6">
                <Link to="/wishlist" className="relative p-2 text-gray-600 hover:text-red-500" onClick={toggleNavbar}>
                  <img src="/icons/wishlist.svg" alt="wishlist" className="h-5 w-5" />
                  {wishlist && wishlist.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-xs px-1">
                      {wishlist.length}
                    </span>
                  )}
                </Link>
                <Link to="/cart" className="relative p-2 text-gray-600 hover:text-indigo-600" onClick={toggleNavbar}>
                  <ShoppingBag className="h-5 w-5" />
                  {cart && cart.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-indigo-600 text-white rounded-full text-xs px-1">
                      {cart.length}
                    </span>
                  )}
                </Link>
                {user ? (
                  <div className="flex items-center gap-2">
                    <span className="p-2 bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                      {getInitials(user.username)}
                    </span>
                    <button onClick={onLogout} className="text-sm text-gray-600 hover:text-red-500">Logout</button>
                  </div>
                ) : null}
              </div>
              {/* Sign Up and Login at the bottom */}
              {!user && (
                <div className="flex flex-col gap-2 mt-auto">
                  <button
                    className="p-2 text-gray-600 hover:text-purple-600 border border-purple-600 rounded"
                    onClick={() => { navigate('/signup'); toggleNavbar(); }}
                  >
                    Sign Up
                  </button>
                  <button
                    className="p-2 text-gray-600 hover:text-purple-600 border border-purple-600 rounded"
                    onClick={() => { navigate('/login'); toggleNavbar(); }}
                  >
                    Login
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

