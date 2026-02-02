import { useState } from 'react';

const Navbar = ({ cartCount, onCartClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Navigation */}
      <nav className="navbar fixed top-0 left-0 right-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold text-indigo-600">LuxeShop</a>
          
          <div className="hidden md:flex space-x-6 items-center">
            <a href="#home" className="text-gray-700 hover:text-indigo-600 font-medium">Home</a>
            <a href="#products" className="text-gray-700 hover:text-indigo-600 font-medium">Shop</a>
            <a href="#categories" className="text-gray-700 hover:text-indigo-600 font-medium">Collections</a>
            <a href="#newsletter" className="text-gray-700 hover:text-indigo-600 font-medium">About</a>
            <a href="#footer" className="text-gray-700 hover:text-indigo-600 font-medium">Contact</a>
            
            <div className="flex items-center space-x-4 ml-6">
              <div className="relative">
                <input type="text" placeholder="Search..." className="search-box w-40 px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:border-indigo-500" />
                <i className="fas fa-search absolute right-3 top-2.5 text-gray-400"></i>
              </div>
              <div className="relative">
                <button onClick={onCartClick} className="text-gray-700 hover:text-indigo-600">
                  <i className="fas fa-shopping-cart text-xl"></i>
                  <span className="cart-count">{cartCount}</span>
                </button>
              </div>
              <a href="#" className="text-gray-700 hover:text-indigo-600">
                <i className="fas fa-user text-xl"></i>
              </a>
            </div>
          </div>
          
          <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-gray-700">
            <i className="fas fa-bars text-xl"></i>
          </button>
        </div>
      </nav>
      
      {/* Mobile Menu */}
      <div className={`mobile-menu fixed top-0 right-0 bottom-0 w-64 bg-white shadow-lg z-50 p-4 ${isMobileMenuOpen ? 'active' : ''}`}>
        <div className="flex justify-between items-center mb-8">
          <a href="#" className="text-xl font-bold text-indigo-600">LuxeShop</a>
          <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-700">
            <i className="fas fa-times"></i>
          </button>
        </div>
        <nav className="flex flex-col space-y-4">
          <a href="#home" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-700 hover:text-indigo-600 font-medium py-2 border-b border-gray-100">Home</a>
          <a href="#products" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-700 hover:text-indigo-600 font-medium py-2 border-b border-gray-100">Shop</a>
          <a href="#categories" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-700 hover:text-indigo-600 font-medium py-2 border-b border-gray-100">Collections</a>
          <a href="#newsletter" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-700 hover:text-indigo-600 font-medium py-2 border-b border-gray-100">About</a>
          <a href="#footer" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-700 hover:text-indigo-600 font-medium py-2 border-b border-gray-100">Contact</a>
        </nav>
        <div className="mt-8 space-y-4">
          <input type="text" placeholder="Search..." className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:border-indigo-500" />
          <div className="flex space-x-4">
            <a href="#" className="text-gray-700 hover:text-indigo-600 flex-1 text-center py-2 border border-gray-300 rounded-full">
              <i className="fas fa-user"></i>
            </a>
            <button onClick={() => { onCartClick(); setIsMobileMenuOpen(false); }} className="text-gray-700 hover:text-indigo-600 flex-1 text-center py-2 border border-gray-300 rounded-full relative">
              <i className="fas fa-shopping-cart"></i>
              <span className="cart-count">{cartCount}</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
