import { useState, useEffect, useRef } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Categories from './components/Categories'
import Deals from './components/Deals'
import Products from './components/Products'
import Testimonials from './components/Testimonials'
import Cart from './components/Cart'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'

function App() {
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const cartRef = useRef(null)

  // Close cart when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (cartRef.current && !cartRef.current.contains(event.target) && 
          !event.target.closest('.fas.fa-shopping-cart')?.parentElement) {
        setIsCartOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const addToCart = (productId) => {
    const existingItemIndex = cart.findIndex(item => item.id === productId)
    
    if (existingItemIndex >= 0) {
      const newCart = [...cart]
      newCart[existingItemIndex].quantity++
      setCart(newCart)
    } else {
      setCart([...cart, { id: productId, quantity: 1 }])
    }
    
    // Auto-open cart
    setIsCartOpen(true)
  }

  const updateQuantity = (index, action) => {
    const newCart = [...cart]
    if (action === 'increase') {
      newCart[index].quantity++
    } else if (action === 'decrease' && newCart[index].quantity > 1) {
      newCart[index].quantity--
    }
    setCart(newCart)
  }

  const removeItem = (index) => {
    const newCart = cart.filter((_, i) => i !== index)
    setCart(newCart)
  }

  const handleCheckout = () => {
    alert('Redirecting to checkout...')
    setCart([])
    setIsCartOpen(false)
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)

  return (
    <div className="min-h-screen">
      <Navbar 
        cartCount={cartCount} 
        onCartClick={() => setIsCartOpen(!isCartOpen)} 
      />
      
      <div ref={cartRef}>
        <Cart 
          isOpen={isCartOpen}
          cart={cart}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeItem}
          onCheckout={handleCheckout}
        />
      </div>

      <Hero />
      <Features />
      <Categories />
      <Deals />
      <Products onAddToCart={addToCart} />
      <Testimonials />
      <Newsletter />
      <Footer />
      <BackToTop />
    </div>
  )
}

export default App
