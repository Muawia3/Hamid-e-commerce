const Cart = ({ isOpen, cart, onUpdateQuantity, onRemoveItem, onCheckout }) => {
  const products = [
    {
      id: 1,
      name: "Premium Leather Jacket",
      price: 249.99,
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop",
      alt: "Black premium leather jacket with silver zippers and stylish collar"
    },
    {
      id: 2,
      name: "Designer Silk Scarf",
      price: 89.99,
      image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&h=500&fit=crop",
      alt: "Colorful designer silk scarf with intricate geometric patterns"
    },
    {
      id: 3,
      name: "Minimalist Watch",
      price: 199.99,
      image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400&h=500&fit=crop",
      alt: "Silver minimalist watch with black leather strap on wooden background"
    },
    {
      id: 4,
      name: "Wireless Headphones",
      price: 179.99,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=500&fit=crop",
      alt: "Modern wireless headphones with black matte finish and gold accents"
    },
    {
      id: 5,
      name: "Organic Cotton T-Shirt",
      price: 39.99,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop",
      alt: "White organic cotton t-shirt folded neatly on wooden surface"
    },
    {
      id: 6,
      name: "Handcrafted Ceramic Mug",
      price: 24.99,
      image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=500&fit=crop",
      alt: "Handcrafted ceramic mug with blue glaze on a rustic table"
    },
    {
      id: 7,
      name: "Luxury Wool Coat",
      price: 329.99,
      image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=500&fit=crop",
      alt: "Beige wool coat with black buttons on a hanger against neutral background"
    },
    {
      id: 8,
      name: "Handmade Leather Wallet",
      price: 59.99,
      image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=500&fit=crop",
      alt: "Brown handmade leather wallet showing multiple card slots"
    }
  ];

  const getProduct = (id) => products.find(p => p.id === id);
  
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cart.reduce((total, item) => {
    const product = getProduct(item.id);
    return total + (product.price * item.quantity);
  }, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed top-20 right-4 md:right-8 w-80 bg-white shadow-xl rounded-lg z-50 overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-bold text-lg">Your Cart ({totalItems})</h3>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {cart.length === 0 ? (
          <div className="p-4 flex items-center justify-center h-32 text-gray-500">
            Your cart is empty
          </div>
        ) : (
          cart.map((item, index) => {
            const product = getProduct(item.id);
            return (
              <div key={index} className="cart-item p-4 border-b border-gray-200 flex">
                <div className="w-16 h-16 mr-4">
                  <img src={product.image} alt={product.alt} className="w-full h-full object-cover rounded" />
                </div>
                <div className="flex-grow">
                  <h4 className="font-medium">{product.name}</h4>
                  <div className="flex justify-between items-center mt-1">
                    <div className="text-sm text-gray-500">
                      ${product.price.toFixed(2)} × {item.quantity}
                    </div>
                    <div className="font-bold">
                      ${(product.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                  <div className="flex items-center mt-2">
                    <button 
                      onClick={() => onUpdateQuantity(index, 'decrease')}
                      className="border rounded-full w-6 h-6 flex items-center justify-center hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="mx-2">{item.quantity}</span>
                    <button 
                      onClick={() => onUpdateQuantity(index, 'increase')}
                      className="border rounded-full w-6 h-6 flex items-center justify-center hover:bg-gray-100"
                    >
                      +
                    </button>
                    <button 
                      onClick={() => onRemoveItem(index)}
                      className="ml-auto text-red-500 text-sm hover:text-red-700"
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
      <div className="p-4 border-t border-gray-200">
        <div className="flex justify-between mb-4">
          <span className="font-bold">Total:</span>
          <span className="font-bold">${totalPrice.toFixed(2)}</span>
        </div>
        <button 
          onClick={onCheckout}
          className="btn-primary text-white w-full py-2 rounded-lg"
          disabled={cart.length === 0}
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
