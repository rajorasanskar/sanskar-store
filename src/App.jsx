import { useState, useEffect } from 'react'
import './index.css'

const PRODUCTS = [
  { id: 1, name: 'Crystal Core X1', price: 129, description: 'Premium noise-cancelling headphones.', category: 'Audio', image: '/images/headphones.png' },
  { id: 2, name: 'Nebula Watch Pro', price: 299, description: 'Next-gen smartwatch with AI health tracking.', category: 'Wearables', image: '/images/smartwatch.png' },
  { id: 3, name: 'Vortex Swift Mouse', price: 89, description: 'Ultra-lightweight gaming mouse (50g).', category: 'Accessories', image: '/images/mouse.png' },
  { id: 4, name: 'Lumina Key Deck', price: 159, description: 'Customizable mechanical keyboard with OLED screen.', category: 'Accessories', image: '/images/keyboard.png' },
  { id: 5, name: 'Zenith Hub Max', price: 79, description: '12-in-1 thunderbolt docking station.', category: 'Tech', image: '/images/hub.png' },
]

function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('sanskar-cart')
    return savedCart ? JSON.parse(savedCart) : []
  })
  const [isCartOpen, setIsCartOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem('sanskar-cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === product.id)
      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prevCart, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId))
  }

  const updateQuantity = (productId, delta) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id === productId) {
          const newQuantity = Math.max(1, item.quantity + delta)
          return { ...item, quantity: newQuantity }
        }
        return item
      })
    )
  }

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo">SANSKAR<span>STORE</span></div>
        <button className="cart-badge-container" onClick={() => setIsCartOpen(true)}>
          <div className="cart-icon">🛒</div>
          {totalItems > 0 && <span className="badge">{totalItems}</span>}
        </button>
      </header>

      <main className="product-grid">
        {PRODUCTS.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image} alt={product.name} loading="lazy" />
              <div className="category-tag">{product.category}</div>
            </div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <div className="product-footer">
                <span className="price">₹{product.price}</span>
                <button className="add-btn" onClick={() => addToCart(product)}>Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </main>

      {isCartOpen && (
        <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h2>Your Cart</h2>
              <button className="close-btn" onClick={() => setIsCartOpen(false)}>✕</button>
            </div>

            <div className="cart-items">
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <p>Your cart is empty.</p>
                  <button className="continue-btn" onClick={() => setIsCartOpen(false)}>Continue Shopping</button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div className="item-info">
                      <h4>{item.name}</h4>
                      <span className="price">₹{item.price}</span>
                    </div>
                    <div className="item-controls">
                      <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                      <button className="remove-btn" onClick={() => removeFromCart(item.id)}>🗑️</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="cart-footer">
                <div className="summary">
                  <div className="summary-row">
                    <span>Total Items:</span>
                    <span>{totalItems}</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total Price:</span>
                    <span>₹{totalPrice.toFixed(2)}</span>
                  </div>
                </div>
                <button className="checkout-btn">Checkout Now</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
