import React, { useState } from 'react';
import ecomData from './data/products.json';
import Navbar from './components/Navbar';
import Login from './components/Login';
import CategoryItem from './components/CatagoryItem';
import ProductCard from './components/ProductCard';
import CartPage from './components/CartPage';
import Checkout from './components/Checkout';


function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState('shop'); 
  
  const [activeCat, setActiveCat] = useState('all');
  const [cart, setCart] = useState([]);
  const [likes, setLikes] = useState([]);
  const [checkoutItems, setCheckoutItems] = useState([]);

  const filteredProducts = activeCat === 'all' 
    ? ecomData.products 
    : ecomData.products.filter(p => p.categoryId === activeCat);

  const handleLike = (id) => {
    setLikes(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleAddToCart = (item) => {
    setCart([...cart, item]);
    alert(`${item.title} berhasil dimasukkan ke keranjang!`);
  };

  const handleRemoveFromCart = (indexToRemove) => {
    setCart(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  const handleBuyNow = (product) => {
    setCheckoutItems([product]);
    setCurrentView('checkout');
  };


  const handleCartCheckout = () => {
    setCheckoutItems(cart);
    setCurrentView('checkout');
  };


  const handlePaymentSuccess = () => {
    alert('🎉 Pembayaran Berhasil! Pesanan Anda sedang diproses. Terima kasih telah berbelanja di We Shop.');
    if (checkoutItems.length === cart.length) setCart([]);
    
    setCheckoutItems([]);
    setCurrentView('shop');
  };




  if (!isLoggedIn) return <Login onLogin={() => setIsLoggedIn(true)} />;

  if (currentView === 'cart') {
    return (
      <CartPage 
        cart={cart}
        onBack={() => setCurrentView('shop')}
        onCheckout={handleCartCheckout}
        onRemoveItem={handleRemoveFromCart}
      />
    );
  }


  if (currentView === 'checkout') {
    return (
      <Checkout 
        items={checkoutItems} 
        onBack={() => checkoutItems.length === cart.length ? setCurrentView('cart') : setCurrentView('shop')} 
        onSuccess={handlePaymentSuccess} 
      />
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <Navbar 
        cartCount={cart.length} 
        likeCount={likes.length} 
        onOpenCart={() => setCurrentView('cart')} 
      />
      
      <main className="max-w-7xl mx-auto px-4 mt-10">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Kategori Produk</h2>
        </div>

        <section className="flex flex-wrap justify-center gap-4 mb-12">
          <CategoryItem 
            category={{ name: 'Semua', icon: '🌟' }} 
            isActive={activeCat === 'all'} 
            onClick={() => setActiveCat('all')}
          />
          {ecomData.categories.map(cat => (
            <CategoryItem 
              key={cat.id} 
              category={cat} 
              isActive={activeCat === cat.id}
              onClick={() => setActiveCat(cat.id)}
            />
          ))}
        </section>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Katalog Tersedia</h2>
        </div>

        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id}
              product={product}
              isLiked={likes.includes(product.id)}
              onLike={handleLike}
              onAdd={handleAddToCart}
              onBuyNow={handleBuyNow}
            />
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;