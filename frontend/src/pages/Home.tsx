import React, { useState, useEffect } from 'react';
import Button from '../components/ui/Button';
import { useNavigate, Link } from 'react-router-dom';
import StarRating from '../components/StarRating';
import ReviewComponent from '../components/ReviewComponent';
import AuthPromptModal from '../components/AuthPromptModal';


type Product = {
  id: number;
  image: string;
  caption: string;
  source?: string; // Added for wishlist source tagging
  // add other fields if needed
};

const Home = ({
  newarrivals = [],
  categoryformen = [],
  categoryforwomen = [],
  products = [],
  wishlist = [],
  setWishlist = () => {},
  review = [],
  todos = [],
  user = null,
}: {
  newarrivals?: Product[];
  categoryformen?: any[];
  categoryforwomen?: any[];
  products?: any[];
  wishlist?: Product[];
  setWishlist?: React.Dispatch<React.SetStateAction<Product[]>>;
  review?: any[];
  todos?: any[];
  user?: any;
}) => {
  const [index, setIndex] = useState(0);
  const [productIndex, setProductIndex] = useState(0);
  const [showAuthPrompt, setShowAuthPrompt] = useState(false);
  const [itemsPerView, setItemsPerView] = useState(4);
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) { // sm
        setItemsPerView(1);
      } else if (window.innerWidth < 768) { // md
        setItemsPerView(2);
      } else {
        setItemsPerView(4);
      }
    };
    updateItemsPerView();
    window.addEventListener('resize', updateItemsPerView);
    return () => window.removeEventListener('resize', updateItemsPerView);
  }, []);

  const slides = [
    {
      image: '/images/shop-hero.jpg',
      sub: 'T-Shirt / Tops',
      title: 'Summer \n Value Pack',
      description: 'Cool / Colorful / Comfy',
    },
    {
      image: '/images/shop-hero3.jpg',
      sub: 'T-Shirt / Tops',
      title: 'Casual Essentials',
      description: 'Simple / Smart / Stylish',
    },
  ];

  // Auto Slide: change slide every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const next = () => {
    setIndex((index + 1) % slides.length);
  };

  const prev = () => {
    setIndex((index - 1 + slides.length) % slides.length);
  };

  const goToSlide = (slideIndex: number) => {
    setIndex(slideIndex);
  };

  // Product carousel functions
  const maxProductIndex = Math.max(0, newarrivals.length - itemsPerView);

  const nextProducts = () => {
    setProductIndex((prevIndex) => 
      prevIndex >= maxProductIndex ? 0 : prevIndex + 1
    );
  };

  const prevProducts = () => {
    setProductIndex((prevIndex) => 
      prevIndex <= 0 ? maxProductIndex : prevIndex - 1
    );
  };

  const visibleProducts = newarrivals.slice(productIndex, productIndex + itemsPerView);

  const toggleWishlist = (item: Product, source?: string) => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }
    const itemWithSource = source ? { ...item, source } : item;
    if (wishlist.some(w => w.id === item.id && (!source || w.source === source))) {
      setWishlist(wishlist.filter(w => !(w.id === item.id && (!source || w.source === source))));
    } else {
      setWishlist([...wishlist, itemWithSource]);
    }
  };

  // Transform reviews to have star_set as an array of star image URLs
  const transformedReviews = review.map((r: any) => ({
    ...r,
    star_set: r.star_set ? [
      r.star_set.one_star,
      r.star_set.two_star,
      r.star_set.three_star,
      r.star_set.four_star,
      r.star_set.five_star,
    ] : []
  }));

  return (
    <>
      {/* Login Modal for Wishlist */}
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
      <AuthPromptModal open={showAuthPrompt} onClose={() => setShowAuthPrompt(false)} />
      <div
        className={`w-full min-h-[400px] sm:min-h-[500px] md:min-h-[600px] lg:min-h-[700px] xl:min-h-[800px] 2xl:min-h-[900px] h-[60vh] md:h-[80vh] lg:h-screen relative transition-all duration-500 flex items-center ${
          index === 0 
            ? 'bg-gradient-to-r from-blue-300 to-blue-400' 
            : 'bg-gradient-to-r from-orange-400 to-yellow-400'
        }`}
        style={{
          backgroundImage: `url(${slides[index].image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Background overlay for small screens */}
        <div className={`absolute inset-0 md:hidden ${
          index === 0 
            ? 'bg-gradient-to-r from-blue-300 to-blue-400' 
            : 'bg-gradient-to-r from-orange-400 to-yellow-400'
        }`}></div>
        {/* Slide Content */}
        <div className="absolute left-8 sm:left-1/4 md:left-16 lg:left-[10%] top-1/2 transform -translate-y-1/2 text-white max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg space-y-3 sm:space-y-4 flex flex-col gap-4 sm:gap-6 px-2 sm:px-0">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium drop-shadow-md">{slides[index].sub}</h2>
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold whitespace-pre-line drop-shadow-md leading-tight">{slides[index].title}</h1>
          <p className="text-base sm:text-lg md:text-2xl lg:text-3xl font-medium drop-shadow-md">{slides[index].description}</p>
          <div>
            <Button onClick={() => alert('Clicked!')} className="px-4 py-2 sm:px-6 sm:py-3 text-sm sm:text-base md:text-lg" />
          </div>
        </div>

        {/* Arrows */}
        <button
          onClick={prev}
          className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 text-white p-1 sm:p-2 rounded-full hover:bg-black/30 transition-colors z-10"
        >
          <img src="/icons/left.svg" alt="Prev" className="w-5 h-5 sm:w-6 sm:h-6 md:w-10 md:h-10" />
        </button>
        <button
          onClick={next}
          className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 text-white p-1 sm:p-2 rounded-full hover:bg-black/30 transition-colors z-10"
        >
          <img src="/icons/right.svg" alt="Next" className="w-5 h-5 sm:w-6 sm:h-6 md:w-10 md:h-10" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 sm:gap-3 z-10">
          {slides.map((_, i) => (
            <span
              key={i}
              onClick={() => goToSlide(i)}
              className={`w-4 h-2 sm:w-8 sm:h-3 md:w-16 md:h-3 rounded-full cursor-pointer transition-all duration-300 ${
                index === i ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Deal section */}
      <section className="py-5 max-w-[1200px] mx-auto">
        <div className="flex flex-wrap justify-between gap-5 md:my-32 mx-2">
          {/* Card 1 */}
          <div className="relative flex-1 min-w-[300px] h-[400px] sm:rounded-[10px] overflow-hidden shadow-lg">
            <div
              className="absolute top-0 left-0 w-[150%] h-[190%] bg-cover bg-center z-10 transition-transform duration-300"
              style={{
                backgroundImage: 'url("/images/shop-hero2.jpg")',
              }}
            ></div>
            <div className="absolute top-[67.29px] left-5 text-white p-5 z-20 space-y-3">
              <h4 className="font-[Montserrat] text-lg font-extrabold leading-[30.06px]">Low Price</h4>
              <h3 className="font-[Core Sans C 75] text-[34px] font-extrabold leading-[45.1px]">
                High Coziness
              </h3>
              <p className="font-[Core Sans C 75] text-base font-medium leading-[25.06px]">UPTO 50% OFF</p>
              <button className="font-[Core Sans C 75] text-white text-xl font-extrabold leading-[30.13px] hover:border-b hover:border-white transition-all">
                Explore Items
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative flex-1 min-w-[300px] h-[400px] sm:rounded-[10px] overflow-hidden shadow-lg">
            <div
              className="absolute top-0 left-0 w-[140%] h-[140%] bg-cover bg-center scale-x-[-1] z-10 transition-transform duration-300"
              style={{
                backgroundImage: 'url("/images/shop-hero3.jpg")',
              }}
            ></div>
            <div className="absolute top-[67.29px] left-5 text-white p-5 z-20 space-y-3">
              <h4 className="font-[Montserrat] text-lg font-extrabold leading-[30.06px]">Beyoung Presents</h4>
              <h3 className="font-[Core Sans C 75] text-[34px] font-extrabold leading-[45.1px]">
                Breezy Summer <br /> Style
              </h3>
              <p className="font-[Core Sans C 75] text-base font-medium leading-[25.06px]">UPTO 50% OFF</p>
              <button className="font-[Core Sans C 75] text-white text-xl font-extrabold leading-[30.13px] hover:border-b hover:border-white transition-all">
                Explore Items
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="max-w-[1200px] mx-auto px-4 md:py-10">
        <div className='flex items-center mb-6 gap-8'>
            <div className="w-2 h-5 sm:h-8 bg-purple-600 rounded"></div>
            <h2 className="text-2xl sm:text-4xl  font-bold">New Arrivals</h2>
        </div>
        {newarrivals.length === 0 ? (
          <div className="text-center py-8 text-gray-500">Loading new arrivals...</div>
        ) : (
          <div className="flex items-center gap-4">
            {/* Left Arrow */}
            {newarrivals.length > itemsPerView && (
              <button
                onClick={prevProducts}
                className="flex-shrink-0 rounded-full hover:bg-gray-100 transition-colors"
              >
                <img src="/icons/arrow-left.svg" alt="Prev" className="w-4 h-4" />
              </button>
            )}
            
            {/* Product Grid Container */}
            <div className="flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-300">
                {visibleProducts.map((newarrival) => (
                  <div key={newarrival.id} className="">
                    <img 
                      src={`http://localhost:8000${newarrival.image}`}
                      alt={newarrival.caption} 
                      className="rounded-lg w-full h-auto object-cover"
                    />
                    <p className="mt-2 text-lg font-semibold text-gray-700">{newarrival.caption}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Arrow */}
            {newarrivals.length > itemsPerView && (
              <button
                onClick={nextProducts}
                className="flex-shrink-0 rounded-full hover:bg-gray-100 transition-colors"
              >
                <img src="/icons/arrow-right.svg" alt="Next" className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </section>


      {/* middle section */}
       <section className="middle">
      <div className="max-w-[1200px] mx-auto flex justify-between items-center p-5 min-h-[600px] h-screen hidden md:flex">
        {/* Left Panel */}
        <div 
          className="flex-1 bg-cover bg-center bg-no-repeat flex justify-center items-center h-[80%] text-white scale-x-[-1] rounded-r-[10px]"
          style={{
            backgroundImage: "url('/images/fbg1.jpg')"
          }}
        >
          <div className="max-w-[500px] scale-x-[-1] px-4">
            <h1 className="font-[Core Sans C 75] text-[34px] font-extrabold leading-[50px] mb-5 uppercase tracking-[0.21px]">
              WE MADE YOUR EVERYDAY FASHION BETTER!
            </h1>
            <p className="font-[Causten] text-xl font-light leading-6 mb-[30px]">
              In our journey to improve everyday fashion, euphoria presents EVERYDAY wear range - Comfortable & Affordable fashion 24/7
            </p>
            <a 
              href="#" 
              className="inline-block py-3 px-11 bg-white text-[#3C4242] no-underline rounded-lg font-semibold text-base font-[Causten] transition-all duration-300 ease-in-out hover:bg-white/80 hover:-translate-y-[3px]"
            >
              Shop Now
            </a>
          </div>
        </div>

        {/* Right Panel */}
        <div 
          className="flex-1 bg-cover bg-center bg-no-repeat h-[80%] rounded-r-[10px]"
          style={{
            backgroundImage: "url('/images/fbg2.jpg')"
          }}
        >
        </div>
      </div>
    </section>





    {/* Category for Men */}
<section className="max-w-[1200px] mx-auto px-4 py-10">
  <div className="mb-6 flex items-center space-x-4">
    <div className="w-2 h-5 sm:h-8  bg-purple-600 rounded"></div>
    <h2 className="text-2xl sm:text-4xl font-bold">
      <Link to="/men-category" className="hover:underline">Categories For Men</Link>
    </h2>
  </div>
  {categoryformen.length === 0 ? (
    <div className="text-center py-8 text-gray-500">Loading category for men...</div>
  ) : (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      {categoryformen.map((item: any) => (
        <Link key={item.id} to={`/men-category/${item.id}`} className="overflow-hidden rounded-lg hover:-translate-y-1 transition-all duration-300 bg-white block">
          <img
            src={`http://localhost:8000${item.image}`}
            alt={item.title}
            className="w-full h-fit object-cover"
          />
          <div className="py-4 flex flex-col justify-between h-full">
            <div className="font-bold text-lg">
              <h3 className='flex justify-between items-center'>
                {item.title}
                <span className="ml-2">
                  <img src="/icons/arrow-right.svg" alt="arrow" className="w-4 h-4" />
                </span>
              </h3>
              <span className="text-sm text-gray-500 mt-2 flex justify-between items-center hover:underline hover:text-black">
                Explore Now!
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )}
</section>

{/* Category for Women */}
<section className="max-w-[1200px] mx-auto px-4 py-10">
  <div className="mb-6 flex items-center space-x-4">
    <div className="w-2 h-5 sm:h-8  bg-purple-600 rounded"></div>
    <h2 className="text-2xl sm:text-4xl font-bold">
      <Link to="/women-category" className="hover:underline">Categories For Women</Link>
    </h2>
  </div>
  {categoryforwomen.length === 0 ? (
    <div className="text-center py-8 text-gray-500">Loading category for Women...</div>
  ) : (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      {categoryforwomen.map((item: any) => (
        <Link key={item.id} to={`/women-category/${item.id}`} className="overflow-hidden rounded-lg hover:-translate-y-1 transition-all duration-300 bg-white block">
          <img
            src={`http://localhost:8000${item.image}`}
            alt={item.title}
            className="w-full h-fit object-cover"
          />
          <div className="py-4 flex flex-col justify-between h-full">
            <div className="font-bold text-lg">
              <h3 className='flex justify-between items-center'>
                {item.title}
                <span className="ml-2">
                  <img src="/icons/arrow-right.svg" alt="arrow" className="w-4 h-4" />
                </span>
              </h3>
              <span className="text-sm text-gray-500 mt-2 flex justify-between items-center hover:underline hover:text-black">
                Explore Now!
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )}
</section>


{/* top deal */}
<div className="max-w-[1200px] mx-auto px-4 my-10 bg-[#3C4242] rounded-lg p-8 mx-auto max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-white text-3xl sm:text-5xl font-bold mb-2">Top Brands Deal</h1>
        <p className="text-gray-300 text-xl sm:text-2xl">
          Up To <span className="text-yellow-400 font-semibold">60%</span> off on brands
        </p>
      </div>
      
      <div className="flex flex-wrap justify-center gap-4">
        {/* Nike */}
        <div className="bg-white rounded-lg p-4  h-20 flex items-center justify-center shadow-md hover:shadow-lg transition-shadow cursor-pointer">
          <div className="text-black font-bold text-2xl transform -skew-x-12">
            <img src="/images/nike.jpg" alt="nike" />
          </div>
        </div>
        
        {/* H&M */}
        <div className="bg-white rounded-lg p-4 h-20 flex items-center justify-center shadow-md hover:shadow-lg transition-shadow cursor-pointer">
          <div className=" font-bold text-2xl">
            <img src="/images/H&M.jpg" alt="h&m" />
          </div>
        </div>
        
        {/* Levi's */}
        <div className="bg-white rounded-lg p-4 h-20 flex items-center justify-center shadow-md hover:shadow-lg transition-shadow cursor-pointer">
          <div className=" text-white px-3 py-1 rounded font-bold text-sm">
            <img src="/images/levis.jpg" alt="levis" />
          </div>
        </div>
        
        {/* U.S. POLO ASSN. */}
        <div className="bg-white rounded-lg p-4 h-20flex items-center justify-center shadow-md hover:shadow-lg transition-shadow cursor-pointer">
          <div className="text-center">
            <div className="text-blue-800 font-bold text-xs"><img src="/images/USPA.jpg" alt="uspa" /></div>
          </div>
        </div>
        
        {/* Puma */}
        <div className="bg-white rounded-lg p-4 h-20 flex items-center justify-center shadow-md hover:shadow-lg transition-shadow cursor-pointer">
          <div className="text-black font-bold text-xl">
            <img src="/images/puma.jpg" alt="puma" />
          </div>
        </div>
      </div>
    </div>


    {/* Category for limelight */}
<section className="max-w-[1200px] mx-auto px-4 py-16">
  <div className="mb-6 flex items-center space-x-4">
    <div className="w-2 h-5 sm:h-8  bg-purple-600 rounded"></div>
    <h2 className="text-2xl sm:text-4xl font-bold">
      <Link to="/limelight" className="hover:underline">In The Limelight</Link>
    </h2>
  </div>

  {products.length === 0 ? (
    <div className="text-center py-8 text-gray-500">Loading category for limelight...</div>
  ) : (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      {products.slice(0, 4).map((item: any) => (
        <Link key={item.id} to={`/limelight/${item.id}`} className="relative block">
          <img
            src={item.main_image ? `http://localhost:8000${item.main_image}` : ''}
            alt={typeof item.name === 'string' ? item.name : item.name?.title || 'Product'}
            className="w-full h-fit object-cover"
          />
          <button
            className="absolute top-2 right-2 bg-white rounded-full p-2 shadow"
            onClick={e => { e.preventDefault(); toggleWishlist(item, 'limelight'); }}
          >
            <img
              src={wishlist.some(w => w.id === item.id && w.source === 'limelight') ? "/icons/redheart.png" : "/icons/wishlist.svg"}
              alt="wishlist"
              className="w-6 h-6 transition-colors duration-200"
            />
          </button>
          <div className="py-4 flex flex-col justify-between h-full">
            <div className="flex justify-between font-bold text-lg">
              <div>
                <h3 className='flex justify-between items-center text-base text-[#3C4242] font-semibold'>
                  {typeof item.name === 'string' ? item.name : item.name?.title || ''}
                </h3>
                <p className="text-gray-500 text-sm font-medium">
                  {typeof item.brand === 'string' ? item.brand : item.brand?.name || ''}
                </p>
              </div>
              <p className="text-sm font-bold mt-2 text-[#3C4242] bg-[#F6F6F6] p-2 rounded-lg text-center w-fit h-fit">
                {item.price ? `$${item.price}` : ''}
              </p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )}
</section>


<ReviewComponent reviews={transformedReviews} />

    </>
  );
};

export default Home;