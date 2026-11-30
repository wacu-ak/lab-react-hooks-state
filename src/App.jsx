import React, { useState } from 'react'
import ProductList from './components/ProductList'
import DarkModeToggle from './components/DarkModeToggle'
import Cart from './components/Cart'

const App = () => {
  // TODO: Implement state for dark mode toggle
  const [darkMode, setDarkMode] = useState(false);

}
  // TODO: Implement state for cart management
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
  setCart ((previousCart) => [...previousCart, product]);
}
  // TODO: Implement state for category filtering
  const [category, setCategory] = useState('All')

  const ProductList = ({ category, addToCart }) => {
    {sampleProducts
  .filter((product) =>
    category === 'All' || product.category === category
  )
  .map((product) => (
    <ProductCard
      key={product.id}
      product={product}
      addToCart={addToCart}
    />
  ))}
}
  return (
    <div>
      <h1>🛒 Shopping App</h1>
      <p>
        Welcome! Your task is to implement filtering, cart management, and dark
        mode.
      </p>

      {/* TODO: Render DarkModeToggle and implement dark mode functionality */}
      <DarkModeToggle
      darkMode={darkMode}
      setDarkMode={setDarkMode}
      />
      {/* TODO: Implement category filter dropdown */}
      <label>Filter by Category: </label>
      <select>
        <option value="all">All</option>
        <option value="Fruits">Fruits</option>
        <option value="Dairy">Dairy</option>
      </select>

      <ProductList 
      category={category}
      addToCart={addToCart}
       />

      {/* TODO: Implement and render Cart component */}
      <Cart cart={cart}
      />
    </div>
  )

export default App
