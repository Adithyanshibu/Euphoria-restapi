import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import AuthPromptModal from '../components/AuthPromptModal';

// Add Product type for wishlist and cart

type Product = {
  id: number;
  image: string;
  caption?: string;
  name?: string | { title?: string };
  brand?: string | { name?: string };
  price?: number | string;
  main_image?: string;
  source?: string;
  [key: string]: any;
};

const LimelightSingle: React.FC<{
  cart?: Product[];
  setCart?: (cart: Product[]) => void;
  wishlist?: Product[];
  setWishlist?: (wishlist: Product[]) => void;
  products?: Product[];
  categoryformen?: any[];
  categoryforwomen?: any[];
  user?: any;
}> = ({
  cart = [],
  setCart = () => {},
  wishlist = [],
  setWishlist = () => {},
  products = [],
  categoryformen = [],
  categoryforwomen = [],
  user = null,
}) => {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState<number>(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [tab, setTab] = useState('description');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAuthPrompt, setShowAuthPrompt] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    setLoading(true);
    axios.get(`http://localhost:8000/products/${id}/`)
      .then(res => {
        setProduct(res.data);
        setSelectedSize(res.data.sizes ? res.data.sizes.split(',')[0] : '');
        setSelectedColor(res.data.colors ? res.data.colors.split(',')[0] : '');
        setLoading(false);
      })
      .catch(err => {
        setError('Product not found');
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="text-center py-8 text-gray-500">Loading...</div>;
  if (error || !product) return <div className="text-center py-8 text-red-500">{error || 'Product not found'}</div>;

  // Prepare images array for gallery
  const gallery: string[] = Array.isArray(product.images) && product.images.length > 0
    ? product.images
    : (product.main_image ? [product.main_image] : []);

  // Parse sizes and colors
  const sizes = product.sizes ? product.sizes.split(',') : [];
  const colors = product.colors ? product.colors.split(',') : [];
  const details = product.details || {};

  const handleAddToCart = () => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }
    // Check if already in cart (by id and selected size/color)
    const exists = cart.some(
      (item: Product) => item.id === product.id && item.selectedSize === selectedSize && item.selectedColor === selectedColor
    );
    if (!exists) {
      setCart([
        ...cart,
        {
          ...product,
          selectedSize,
          selectedColor,
          quantity: 1,
        },
      ]);
      alert('Added to cart!');
    } else {
      alert('This item is already in your cart.');
    }
  };

  // Like (wishlist) logic
  const isWishlisted = wishlist.some((item: Product) => item.id === product.id);
  const toggleWishlist = () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setShowAuthPrompt(true);
      return;
    }
    if (isWishlisted) {
      setWishlist(wishlist.filter((item: Product) => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  return (
    <>
      {/* Login Modal for Add to Cart */}
      {showLoginModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white rounded-lg p-6 shadow-lg text-center">
            <div className="mb-4 text-lg font-semibold">Please log in or sign up to add items to your cart.</div>
            <div className="flex gap-4 justify-center">
              <a href="/login" className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700">Login</a>
              <a href="/signup" className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300">Sign Up</a>
            </div>
            <button className="mt-4 text-sm text-gray-500 hover:underline" onClick={() => setShowLoginModal(false)}>Cancel</button>
          </div>
        </div>
      )}
      <AuthPromptModal open={showAuthPrompt} onClose={() => setShowAuthPrompt(false)} />
      <div className="">
        <div className="flex flex-col  md:flex-row gap-10 ">
          {/* Image Gallery */}
          {/* <div className='flex justify-center w-full'></div> */}
          <div className="lg:flex justify-center w-full bg-[#F6F6F6] md:w-[50%] md:justify-end gap-6">
            <div className="flex lg:flex-col items-center justify-center gap-2 mb-4">
              
              {/* Thumbnails */}
              {gallery.length > 0 ? gallery.map((img: string, idx: number) => (
                <img
                  key={idx}
                  src={img.startsWith('http') ? img : `http://localhost:8000${img}`}
                  alt="thumb"
                  className={`w-16 h-16 object-cover rounded cursor-pointer border-2 ${selectedImage === idx ? 'border-purple-600' : 'border-transparent'}`}
                  onClick={() => setSelectedImage(idx)}
                />
              )) : null}
              {/* Up Arrow */}
              <button
                onClick={() => setSelectedImage((i: number) => Math.max(i - 1, 0))}
                disabled={selectedImage === 0}
                className={`w-7 h-7 hidden lg:flex flex items-center justify-center rounded-full border ${selectedImage === 0 ? 'opacity-50 cursor-not-allowed' : 'bg-white hover:bg-gray-100'}`}
              >
                <img src="/icons/up-arrow.svg" alt="up" className="w-4 h-4" />
              </button>
              {/* Down Arrow */}
              <button
                onClick={() => setSelectedImage((i: number) => Math.min(i + 1, gallery.length - 1))}
                disabled={selectedImage === gallery.length - 1}
                className={`w-7 h-7 hidden lg:flex flex items-center justify-center rounded-full border ${selectedImage === gallery.length - 1 ? 'opacity-50 cursor-not-allowed' : 'bg-white hover:bg-gray-100'}`}
              >
                <img src="/icons/down-arrow.svg" alt="down" className="w-4 h-4" />
              </button>
            </div>
            <img
              src={gallery.length > 0 ? (gallery[selectedImage].startsWith('http') ? gallery[selectedImage] : `http://localhost:8000${gallery[selectedImage]}`) : ''}
              alt="main"
              className="object-cover rounded-lg w-full lg:h-full max-w-xs sm:max-w-sm md:max-w-fit mx-auto lg:mx-0"
            />
          </div>
          {/* Product Info */}
          <div className="relative mt-12 items-center mx-4">
            {/* Product Info continues, like and cart buttons removed */}
            <div className="flex items-center gap-4 text-sm text-[#807D7E] mb-2">Shop <img src="/icons/right-arrow-light.svg" alt="right arrow" /> Women <img src="/icons/right-arrow-light.svg" alt="right arrow" /> Top</div>
            <h1 className="text-xl md:text-3xl text-[#3C4242] font-bold mb-2">{product.name}</h1>
            <div className="sm:flex items-center gap-2 mb-4">
              <div className='flex items-center'>
                <span className="flex gap-1">
                  {[1,2,3,4,5].map(i => (
                    <img key={i} src={i <= Math.floor(product.rating) ? '/icons/star.svg' : '/icons/emptystar.svg'} alt="star" className="w-5 h-5" />
                  ))}
                </span>
                <span className="ml-1 text-sm font-medium text-[#807D7E]">{product.rating}</span>
              </div>
              <div className='flex items-center'>
                <img src="/icons/message.svg" alt="message" className='w-4 h-4 ml-2' />
                <span className="ml-2 text-sm font-medium text-[#807D7E]">{product.comments_count} comment</span>
              </div>
            </div>
            <div className="mb-4">
              <div className="flex items-center text-base font-semibold mb-4 gap-4">
                Select Size
                <span className="flex items-center text-sm items-center text-gray-400 ml-2">
                  Size Guide
                <img src="/icons/small rightarrow.svg" alt="arrow" className='ml-2 w-3 h-3'/> 
                </span>
              </div>
              <div className="flex gap-4 text-center">
                {sizes.map((size: string) => (
                  <button
                    key={size}
                    className={`w-8 h-8  text-xs border rounded-lg ${selectedSize === size ? 'bg-[#3C4242] text-white' : 'bg-white text-black'}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            <div className="mb-4">
              <div className="font-medium mb-4 text-[#3F4646]">Colours Available</div>
              <div className="flex gap-2">
                {colors.map((color: string) => (
                  <button
                    key={color}
                    className={`w-7 h-7 rounded-full border-2 ${selectedColor === color ? 'border-[#3F4646]' : 'border-none'}`}
                    style={{ backgroundColor: color }}
                    onClick={() => setSelectedColor(color)}
                  />
                ))}
              </div>
            </div>
            <div className="md:flex items-center  gap-4 mb-6">
              <button
                className="flex items-center gap-3 bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
                onClick={handleAddToCart}
              >
                <img src="/icons/cart1.png" alt="cart" className='w-5 h-5'/>Add to cart
              </button>
              <span className="text-xl font-medium border border-[#3C4242] px-8 py-2 rounded-lg hidden md:flex">${Number(product.price).toFixed(2)}</span>
            </div>
            <hr className='h-[2px] mb-6 bg-[#BEBCBD] border-none'/>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[#3C4242] font-medium text-sm mb-6">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-[#F6F6F6] rounded-full flex items-center justify-center w-10 h-10">
                  <img src="/icons/credit card.svg" alt="secure" className="w-5 h-5" />
                </div>
                Secure payment
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 bg-[#F6F6F6] rounded-full flex items-center justify-center w-10 h-10">
                  <img src="/icons/Size&Fit.svg" alt="secure" className="w-5 h-5" />
                </div>
                Size & Fit
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 bg-[#F6F6F6] rounded-full flex items-center justify-center w-10 h-10">
                  <img src="/icons/truck.svg" alt="secure" className="w-5 h-5" />
                </div>
                Free shipping
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 bg-[#F6F6F6] rounded-full flex items-center justify-center w-10 h-10">
                  <img src="/icons/Free-Shipping&Returns.svg" alt="secure" className="w-5 h-5" />
                </div>
                Free Shipping & Returns
              </div>
            </div>
          </div>
        </div>
        {/* Tabs */}
        <div className="mt-12 gap-6 max-w-7xl mx-auto p-2 sm:p-8 ">
          
          <div className="lg:flex gap-4 max-w-6xl mx-auto p-8 ">
          <div className='w-fit'>
            <div className="mb-6 flex items-center space-x-4">
                <div className="w-2 h-6 bg-purple-600 rounded"></div>
                <h2 className="text-2xl md:text-3xl font-bold">Product Description</h2>
            </div>
            <div className="flex flex-col md:flex-row gap-2 md:gap-6 border-b mb-4 overflow-x-auto">
              <button
                className={`w-full md:w-auto px-4 py-2 font-semibold rounded-t transition-colors duration-200 whitespace-nowrap ${tab === 'description' ? 'border-b-2 border-black text-black' : 'text-gray-500 bg-white hover:bg-gray-100'}`}
                onClick={() => setTab('description')}
              >
                Description
              </button>
              <button
                className={`w-full md:w-auto px-4 py-2 font-semibold rounded-t transition-colors duration-200 whitespace-nowrap ${tab === 'comments' ? 'border-b-2 border-black text-black' : 'text-gray-500 bg-white hover:bg-gray-100'}`}
                onClick={() => setTab('comments')}
              >
                User comments
                {product.user_comments_count > 0 && (
                  <span className={`ml-2 w-full rounded p-1 text-xs text-white ${tab === 'comments' ? 'bg-purple-600' : 'bg-gray-400'}`}>
                    {product.user_comments_count}
                  </span>
                )}
              </button>
              <button
                className={`w-full md:w-auto px-4 py-2 font-semibold rounded-t transition-colors duration-200 whitespace-nowrap ${tab === 'qa' ? 'border-b-2 border-black text-black' : 'text-gray-500 bg-white hover:bg-gray-100'}`}
                onClick={() => setTab('qa')}
              >
                Question & Answer
                {product.questions_answers_count > 0 && (
                  <span className={`ml-2 rounded p-1 text-xs text-white ${tab === 'qa' ? 'bg-purple-600' : 'bg-gray-400'}`}>
                    {product.questions_answers_count}
                  </span>
                )}
              </button>
            </div>
            {tab === 'description' && (
              <div className="text-gray-700 text-base mb-8">{product.description}</div>
            )}
            {tab === 'comments' && (
              <div className="text-gray-700 text-base mb-8">
                {Array.isArray(product.user_comments) && product.user_comments.length > 0 ? (
                  <ul className="space-y-2">
                    {product.user_comments.map((comment: any, idx: number) => (
                      typeof comment === 'string' ? (
                        <li key={idx} className="bg-gray-100 p-3 rounded">{comment}</li>
                      ) : (
                        <li key={comment.id || idx} className="bg-gray-100 p-3 rounded">
                          <div className="font-semibold">{comment.username || 'Anonymous'}</div>
                          <div>{comment.comment || ''}</div>
                          <div className="text-xs text-gray-500">{comment.created_at ? new Date(comment.created_at).toLocaleString() : ''}</div>
                        </li>
                      )
                    ))}
                  </ul>
                ) : (
                  <span>No comments yet.</span>
                )}
              </div>
            )}
            {tab === 'qa' && (
              <div className="text-gray-700 text-base mb-8">
                {Array.isArray(product.questions_answers) && product.questions_answers.length > 0 ? (
                  <ul className="space-y-2">
                    {product.questions_answers.map((qa: any, idx: number) => (
                      <li key={idx} className="bg-gray-100 p-3 rounded">
                        <div><span className="font-semibold">Q:</span> {qa.question}</div>
                        <div><span className="font-semibold">A:</span> {qa.answer}</div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span>No questions yet.</span>
                )}
              </div>
            )}
            </div>
            {/* Product Details Table */}
            <ProductDetailsComponent product={product} />
          </div>
        </div>
        {/* Similar Products Section */}
        <div className="mt-16 max-w-6xl mx-auto p-8 ">
          <div className="mb-6 flex items-center space-x-4">
            <div className="w-2 h-6 bg-purple-600 rounded"></div>
            <h2 className="text-2xl md:text-3xl font-bold">Similar Products</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {/* Limelight - 4 items */}
            {(products.filter((item): item is Product => String(item.id) !== String(product?.id)).slice(0, 4)).map((item) => {
              const nameStr = typeof item.name === 'string' ? item.name : (typeof item.name === 'object' && item.name?.title ? item.name.title : 'Product');
              const brandStr = typeof item.brand === 'string' ? item.brand : (typeof item.brand === 'object' && item.brand?.name ? item.brand.name : '');
              return (
                <a
                  key={item.id}
                  href={`/limelight/${item.id}`}
                  className="relative block bg-white rounded-lg"
                >
                  <img
                    src={item.main_image ? `http://localhost:8000${item.main_image}` : ''}
                    alt={nameStr}
                    className="w-full h-72 object-cover rounded-xl"
                  />
                  <button
                    className="absolute top-4 right-4 bg-white rounded-full p-2 shadow hover:bg-gray-100 border border-gray-200 z-10"
                    onClick={e => {
                      e.preventDefault();
                      if (wishlist.some((w: Product) => w.id === item.id && w.source === 'limelight')) {
                        setWishlist(wishlist.filter((w: Product) => !(w.id === item.id && w.source === 'limelight')));
                      } else {
                        setWishlist([...wishlist, { ...item, source: 'limelight' }]);
                      }
                    }}
                    title={wishlist.some((w: Product) => w.id === item.id && w.source === 'limelight') ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <img
                      src={wishlist.some((w: Product) => w.id === item.id && w.source === 'limelight') ? "/icons/redheart.png" : "/icons/wishlist.svg"}
                      alt="wishlist"
                      className="w-6 h-6 transition-colors duration-200"
                    />
                  </button>
                  <div className="py-4">
                    <div className="font-bold text-lg truncate">{nameStr}</div>
                    <div className="text-gray-500 text-sm truncate">{brandStr}</div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

// ProductDetailsComponent for robust details rendering
const ProductDetailsComponent = ({ product }: { product: any }) => {
  const [details, setDetails] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (product && product.details) {
      try {
        let parsedDetails;
        if (typeof product.details === 'string') {
          parsedDetails = JSON.parse(product.details);
        } else if (typeof product.details === 'object') {
          parsedDetails = product.details;
        } else {
          throw new Error('Invalid details format');
        }
        setDetails(parsedDetails);
        setError(null);
      } catch (err) {
        setError('Failed to load product details');
        setDetails({});
      } finally {
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  }, [product]);

  if (loading) {
    return (
      <div className="bg-gray-100 border border-gray-200 rounded-lg p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-300 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            <div className="h-3 bg-gray-300 rounded w-full"></div>
            <div className="h-3 bg-gray-300 rounded w-3/4"></div>
            <div className="h-3 bg-gray-300 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    );
  }
  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <p className="text-red-600 text-sm">{error}</p>
      </div>
    );
  }
  if (!details || Object.keys(details).length === 0) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <p className="text-gray-500 text-sm">No product details available</p>
      </div>
    );
  }    
  return (
  // <div className="bg-[#F6F6F6] border border-gray-200 rounded-lg overflow-hidden w-full h-fit">
  //   <div className="flex flex-col flex-wrap w-1/2 divide-y md:divide-y md:divide-x divide-gray-200 ">
  //     {Object.entries(details).map(([key, value]) => (
  //       <div key={key} className="px-2 py-6 flex flex-col space-y-2">
  //         <span className="text-gray-500 text-sm">
  //           {key}
  //         </span>
  //         <span className="text-gray-900 text-sm font-medium">
  //           {typeof value === 'string' || typeof value === 'number' ? value : JSON.stringify(value)}
  //         </span>
  //       </div>
  //     ))}
  //   </div>
  // </div>
  <div className="bg-[#F6F6F6] border border-gray-200 rounded-lg overflow-hidden w-full h-fit">
    <div className="grid  sm:grid-cols-3 divide-x divide-y divide-gray-200">
      {Object.entries(details).slice(0, 6).map(([key, value]) => (
        <div key={key} className="px-4 py-6 space-y-2 flex flex-col">
          <span className="text-gray-500 text-sm">
            {key}
          </span>
          <span className="text-gray-900 text-sm font-medium">
            {typeof value === 'string' || typeof value === 'number'
              ? value
              : JSON.stringify(value)}
          </span>
        </div>
      ))}
    </div>
  </div>

  );
};

export default LimelightSingle; 


// className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y md:divide-x divide-gray-200 "