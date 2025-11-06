import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const EuphoriaFooter = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <footer className="bg-[#3C4242] text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Need Help Section */}
          <div>
            <h3 className="text-lg md:text-2xl font-semibold mb-4">Need Help</h3>
            <ul className="space-y-2">
              <li><a href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="/track-order" className="text-gray-300 hover:text-white transition-colors">Track Order</a></li>
              <li><a href="/returns" className="text-gray-300 hover:text-white transition-colors">Returns & Refunds</a></li>
              <li><a href="/faq" className="text-gray-300 hover:text-white transition-colors">FAQ's</a></li>
              <li><a href="/career" className="text-gray-300 hover:text-white transition-colors">Career</a></li>
            </ul>
          </div>

          {/* Company Section */}
          <div>
            <h3 className="text-lg md:text-2xl font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="/about" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
              <li><a href="/blog" className="text-gray-300 hover:text-white transition-colors">euphoria Blog</a></li>
              <li><a href="/euphoriastan" className="text-gray-300 hover:text-white transition-colors">euphoriastan</a></li>
              <li><a href="/collaboration" className="text-gray-300 hover:text-white transition-colors">Collaboration</a></li>
              <li><a href="/media" className="text-gray-300 hover:text-white transition-colors">Media</a></li>
            </ul>
          </div>

          {/* More Info Section */}
          <div>
            <h3 className="text-lg md:text-2xl font-semibold mb-4">More Info</h3>
            <ul className="space-y-2">
              <li><a href="/terms" className="text-gray-300 hover:text-white transition-colors">Term and Conditions</a></li>
              <li><a href="/privacy" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="/shipping" className="text-gray-300 hover:text-white transition-colors">Shipping Policy</a></li>
              <li><a href="/sitemap" className="text-gray-300 hover:text-white transition-colors">Sitemap</a></li>
            </ul>
          </div>

          {/* Location Section */}
          <div>
            <h3 className="text-lg md:text-2xl font-semibold mb-4">Location</h3>
            <div className="space-y-2 text-gray-300">
              <p><a href="mailto:support@euphoria.in" className="hover:text-white transition-colors">support@euphoria.in</a></p>
              <p>Eklingpura Chouraha, Ahmedabad Main Road</p>
              <p>(NH 8- Near Mahadev Hotel) Udaipur, India- 313002</p>
            </div>
          </div>
        </div>

       <div className='sm:flex justify-between items-center'>
           {/* Social Media Icons */}
        <div className="hidden sm:flex space-x-4 mb-8">
          <a href="https://facebook.com" className="bg-white p-2 rounded-xl hover:bg-gray-600 transition-colors">
            <img src='/icons/facebook.svg' className='w-8 h-8' />
          </a>
          <a href="https://instagram.com" className="bg-white p-2 rounded-xl  hover:bg-gray-600 transition-colors">
            <img src='/icons/instagram.svg' className='w-8 h-8' />
          </a>
          <a href="https://twitter.com" className="bg-white p-2 rounded-xl  hover:bg-gray-600 transition-colors">
            <img src='/icons/twitter.svg' className='w-8 h-8' />
          </a>
          <a href="https://linkedin.com" className="bg-white p-2 rounded-xl  hover:bg-gray-600 transition-colors">
            <img src='/icons/linkedin.svg' className='w-8 h-8'  />
          </a>
        </div>

        {/* Download App Section */}
        <div className="mb-8">
          <h3 className="ttext-lg md:text-2xl font-semibold mb-4">Download The App</h3>
          <div className="sm:flex sm:space-x-4">
            <a href="https://play.google.com/store" className="flex items-center space-x-2 bg-[#404040] px-4 py-2 rounded hover:bg-gray-600 transition-colors">
              <div className="w-6 h-6 rounded flex items-center justify-center">
                <span className="text-white text-xs"><img src="/icons/playstoree.svg" alt="playstore" /></span>
              </div>
              <div>
                <p className="text-xs text-gray-300">android app on</p>
                <p className="text-sm font-semibold">Google Play</p>
              </div>
            </a>
            <a href="https://apps.apple.com" className="flex items-center space-x-2 bg-[#404040] px-4 py-2 rounded hover:bg-gray-600 transition-colors">
              <div className="w-6 h-6 bg-gray-500 rounded flex items-center justify-center">
                <span className="text-white text-xs"><img src="/icons/phonee.svg" alt="phone" /></span>
              </div>
              <div>
                <p className="text-xs text-gray-300">Available on the</p>
                <p className="text-sm font-semibold">App Store</p>
              </div>
            </a>
          </div>
        </div>
       </div>

        {/* Popular Categories Dropdown */}
        <div className="border-t border-gray-700 pt-6">
          <button
            onClick={toggleDropdown}
            className="flex items-center justify-between w-full text-left text-lg md:text-2xl font-semibold hover:text-gray-300 transition-colors"
          >
            <span>Popular Categories</span>
            {isDropdownOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
          
          {isDropdownOpen && (
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <h4 className="font-semibold mb-2">Men's Fashion</h4>
                <ul className="space-y-1 text-gray-300">
                  <li><a href="/mens-shirts" className="hover:text-white transition-colors">Shirts</a></li>
                  <li><a href="/mens-pants" className="hover:text-white transition-colors">Pants</a></li>
                  <li><a href="/mens-jackets" className="hover:text-white transition-colors">Jackets</a></li>
                  <li><a href="/mens-shoes" className="hover:text-white transition-colors">Shoes</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Women's Fashion</h4>
                <ul className="space-y-1 text-gray-300">
                  <li><a href="/womens-dresses" className="hover:text-white transition-colors">Dresses</a></li>
                  <li><a href="/womens-tops" className="hover:text-white transition-colors">Tops</a></li>
                  <li><a href="/womens-skirts" className="hover:text-white transition-colors">Skirts</a></li>
                  <li><a href="/womens-accessories" className="hover:text-white transition-colors">Accessories</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Electronics</h4>
                <ul className="space-y-1 text-gray-300">
                  <li><a href="/smartphones" className="hover:text-white transition-colors">Smartphones</a></li>
                  <li><a href="/laptops" className="hover:text-white transition-colors">Laptops</a></li>
                  <li><a href="/headphones" className="hover:text-white transition-colors">Headphones</a></li>
                  <li><a href="/cameras" className="hover:text-white transition-colors">Cameras</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Home & Garden</h4>
                <ul className="space-y-1 text-gray-300">
                  <li><a href="/furniture" className="hover:text-white transition-colors">Furniture</a></li>
                  <li><a href="/decor" className="hover:text-white transition-colors">Decor</a></li>
                  <li><a href="/kitchen" className="hover:text-white transition-colors">Kitchen</a></li>
                  <li><a href="/garden" className="hover:text-white transition-colors">Garden</a></li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-6 mt-6 text-center text-gray-400">
          <p>Copyright © 2023 Euphoria Folks Pvt Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default EuphoriaFooter;