import { useState } from 'react';

const Products = ({ onAddToCart }) => {
  const [filter, setFilter] = useState('all');
  const [wishlist, setWishlist] = useState([]);
  const products = [
    {
      id: 1,
      name: "Premium Leather Jacket",
      price: 249.99,
      oldPrice: 299.99,
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop",
      description: "Handcrafted leather jacket with premium stitching and lining",
      alt: "Black premium leather jacket with silver zippers and stylish collar",
      category: "apparel",
      rating: 4.8,
      reviews: 124
    },
    {
      id: 2,
      name: "Designer Silk Scarf",
      price: 89.99,
      image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&h=500&fit=crop",
      description: "Elegant silk scarf with exclusive pattern",
      alt: "Colorful designer silk scarf with intricate geometric patterns",
      category: "accessories",
      rating: 4.6,
      reviews: 89
    },
    {
      id: 3,
      name: "Minimalist Watch",
      price: 199.99,
      oldPrice: 249.99,
      image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400&h=500&fit=crop",
      description: "Sleek minimalist watch with leather strap",
      alt: "Silver minimalist watch with black leather strap on wooden background",
      category: "accessories",
      rating: 4.9,
      reviews: 203
    },
    {
      id: 4,
      name: "Wireless Headphones",
      price: 179.99,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=500&fit=crop",
      description: "Premium wireless headphones with noise cancellation",
      alt: "Modern wireless headphones with black matte finish and gold accents",
      category: "electronics",
      rating: 4.7,
      reviews: 156
    },
    {
      id: 5,
      name: "Organic Cotton T-Shirt",
      price: 39.99,
      oldPrice: 49.99,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop",
      description: "Soft organic cotton t-shirt",
      alt: "White organic cotton t-shirt folded neatly on wooden surface",
      category: "apparel",
      rating: 4.5,
      reviews: 78
    },
    {
      id: 6,
      name: "Handcrafted Ceramic Mug",
      price: 24.99,
      image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=500&fit=crop",
      description: "Artisan ceramic mug with unique glaze",
      alt: "Handcrafted ceramic mug with blue glaze on a rustic table",
      category: "home",
      rating: 4.8,
      reviews: 92
    },
    {
      id: 7,
      name: "Luxury Wool Coat",
      price: 329.99,
      image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=500&fit=crop",
      description: "Winter wool coat with cashmere lining",
      alt: "Beige wool coat with black buttons on a hanger against neutral background",
      category: "apparel",
      rating: 4.9,
      reviews: 145
    },
    {
      id: 8,
      name: "Handmade Leather Wallet",
      price: 59.99,
      oldPrice: 79.99,
      image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=500&fit=crop",
      description: "Genuine leather wallet with card slots",
      alt: "Brown handmade leather wallet showing multiple card slots",
      category: "accessories",
      rating: 4.7,
      reviews: 112
    }
  ];

  const [notification, setNotification] = useState(false);

  const handleAddToCart = (productId) => {
    onAddToCart(productId);
    setNotification(true);
    setTimeout(() => setNotification(false), 1500);
  };

  const toggleWishlist = (productId) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const calculateDiscount = (price, oldPrice) => {
    return Math.round((1 - price / oldPrice) * 100);
  };

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <section id="products" className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <h2 className="text-3xl font-bold">Featured Products</h2>
          
          <div className="flex gap-2 flex-wrap">
            <button 
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-full font-medium transition-all ${filter === 'all' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
            >
              All
            </button>
            <button 
              onClick={() => setFilter('apparel')}
              className={`px-4 py-2 rounded-full font-medium transition-all ${filter === 'apparel' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
            >
              Apparel
            </button>
            <button 
              onClick={() => setFilter('accessories')}
              className={`px-4 py-2 rounded-full font-medium transition-all ${filter === 'accessories' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
            >
              Accessories
            </button>
            <button 
              onClick={() => setFilter('electronics')}
              className={`px-4 py-2 rounded-full font-medium transition-all ${filter === 'electronics' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
            >
              Electronics
            </button>
            <button 
              onClick={() => setFilter('home')}
              className={`px-4 py-2 rounded-full font-medium transition-all ${filter === 'home' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
            >
              Home
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="product-card bg-white rounded-lg overflow-hidden relative group">
              <div className="relative">
                <img src={product.image} alt={product.alt} className="w-full h-64 md:h-80 object-cover" />
                {product.oldPrice && (
                  <div className="discount-badge">
                    -{calculateDiscount(product.price, product.oldPrice)}%
                  </div>
                )}
                <button 
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-3 left-3 bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:bg-red-50 transition-all"
                >
                  <i className={`${wishlist.includes(product.id) ? 'fas' : 'far'} fa-heart text-red-500`}></i>
                </button>
                <button className="quick-view-btn absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white text-indigo-600 px-4 py-2 rounded-full font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                  Quick View
                </button>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-1 mb-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`fas fa-star text-xs ${i < Math.floor(product.rating) ? '' : 'text-gray-300'}`}></i>
                    ))}
                  </div>
                  <span className="text-xs text-gray-500">({product.reviews})</span>
                </div>
                <h3 className="font-bold text-lg mb-1">{product.name}</h3>
                <p className="text-gray-500 text-sm mb-2">{product.description}</p>
                <div className="flex justify-between items-center">
                  <div>
                    {product.oldPrice && (
                      <span className="text-gray-400 line-through text-sm mr-2">
                        ${product.oldPrice.toFixed(2)}
                      </span>
                    )}
                    <span className="font-bold text-indigo-600">${product.price.toFixed(2)}</span>
                  </div>
                  <button 
                    onClick={() => handleAddToCart(product.id)}
                    className="bg-indigo-600 text-white px-3 py-1 rounded-full hover:bg-indigo-700 hover:scale-105 transition-all"
                  >
                    <i className="fas fa-plus"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Notification */}
      {notification && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg animate-fade-in z-50">
          Added to cart!
        </div>
      )}
    </section>
  );
};

export default Products;
