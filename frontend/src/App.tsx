import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import TodoList from './components/TodoList';
import Wishlist from './pages/Wishlist';
import Limelight from './pages/Limelight';
import LimelightSingle from './pages/LimelightSingle';
import Footer from './components/Footer';
import Cart from './pages/Cart';
import Shop from './pages/Shop';
import MenCategoryAll from './pages/MenCategoryAll';
import MenCategorySingle from './pages/MenCategorySingle';
import WomenCategoryAll from './pages/WomenCategoryAll';
import WomenCategorySingle from './pages/WomenCategorySingle';
import Login from './pages/Login';
import Signup from './pages/Signup';

// Define Product type to match usage in Limelight and Wishlist
type Product = {
  id: number;
  image: string;
  caption: string;
  name?: string | { title?: string };
  brand?: string | { name?: string };
  price?: number | string;
};

function App() {
  const [todos, setTodos] = useState([]);
  const [categorys, setCategorys] = useState([]);
  const [newarrivals, setNewarrivals] = useState([]);
  const [categoryformen, setCategoryformen] = useState([]);
  const [categoryforwomen, setCategoryforwomen] = useState([]);
  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [review, setReview] = useState([]);
  const [cart, setCart] = useState<Product[]>(() => {
    const stored = localStorage.getItem('cart');
    return stored ? JSON.parse(stored) : [];
  });
  const [user, setUser] = useState<{ username: string } | null>(null);

  useEffect(() => {
    axios.get('http://localhost:8000/all-data/')
      .then(res => {
        setTodos(res.data.todos);
        setCategorys(res.data.categorys);
        setNewarrivals(res.data.new_arrivals)
        setCategoryformen(res.data.men_categories)
        setCategoryforwomen(res.data.women_categories)
        setProducts(res.data.product)
        setReview(res.data.review)
      })
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Load user from token on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios.get('http://localhost:8000/auth/users/me/', {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then(res => {
          setUser(res.data);
          // Load cart/wishlist for this user
          const u = res.data.username;
          setCart(JSON.parse(localStorage.getItem(`cart_${u}`) || '[]'));
          setWishlist(JSON.parse(localStorage.getItem(`wishlist_${u}`) || '[]'));
        })
        .catch(() => {
          setUser(null);
          setCart([]);
          setWishlist([]);
        });
    } else {
      setUser(null);
      setCart([]);
      setWishlist([]);
    }
  }, []);

  // Save cart/wishlist to localStorage per user
  useEffect(() => {
    if (user) {
      localStorage.setItem(`cart_${user.username}`, JSON.stringify(cart));
      localStorage.setItem(`wishlist_${user.username}`, JSON.stringify(wishlist));
    }
  }, [cart, wishlist, user]);

  // Clear cart/wishlist on logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setCart([]);
    setWishlist([]);
    window.location.href = '/login';
  };

  return (
    <Router>
      <Navbar categorys={categorys} wishlist={wishlist} cart={cart} user={user} onLogout={handleLogout} products={products} />
      <Routes>
        <Route path="/" element={<Home review={review} products={products} categoryforwomen={categoryforwomen} categoryformen={categoryformen} newarrivals={newarrivals} todos={todos} wishlist={wishlist} setWishlist={setWishlist} />} />
        <Route path="/shop" element={<Shop products={products} wishlist={wishlist} setWishlist={setWishlist} cart={cart} setCart={setCart} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/todos" element={<TodoList todos={todos} />} />
        <Route path="/wishlist" element={<Wishlist wishlist={wishlist} setWishlist={setWishlist} />} />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
        <Route path="/limelight" element={<Limelight products={products} wishlist={wishlist} setWishlist={setWishlist} />} />
        <Route path="/limelight/:id" element={<LimelightSingle cart={cart} setCart={setCart} wishlist={wishlist} setWishlist={setWishlist} products={products} categoryformen={categoryformen} categoryforwomen={categoryforwomen} />} />
        <Route path="/men" element={<MenCategoryAll categoryformen={categoryformen} />} />
        <Route path="/men-category/:id" element={<MenCategorySingle categoryformen={categoryformen} cart={cart} setCart={setCart} wishlist={wishlist} setWishlist={setWishlist} />} />
        <Route path="/women" element={<WomenCategoryAll categoryforwomen={categoryforwomen} />} />
        <Route path="/women-category/:id" element={<WomenCategorySingle categoryforwomen={categoryforwomen} cart={cart} setCart={setCart} wishlist={wishlist} setWishlist={setWishlist} />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
