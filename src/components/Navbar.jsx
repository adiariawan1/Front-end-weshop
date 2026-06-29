import React from 'react';

const Navbar = ({ cartCount, likeCount, onOpenCart }) => { 
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-black text-green-600 tracking-tighter">WE SHOP</h1>
        <div className="flex items-center gap-6 text-gray-700 font-medium">
          <div className="flex items-center gap-1 cursor-pointer">
            <span>❤️</span> <span className="bg-green-100 text-green-700 px-2 rounded-full text-sm">{likeCount}</span>
          </div>
          <div 
            onClick={onOpenCart} 
            className="flex items-center gap-2 cursor-pointer bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            <span>🛒</span> 
            <span className="bg-white text-green-600 px-2 rounded-full text-sm font-bold">
              {cartCount}
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;