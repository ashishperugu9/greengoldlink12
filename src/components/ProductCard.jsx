import React, { createContext, useContext, useState } from "react";

const ProductCartContext = createContext();
export function useProductCart() {
  return useContext(ProductCartContext);
}

const initialProducts = [
  // Add at least 15 products here, example below
  { name: "Organic Tomatoes", category: "Vegetables", price: 5.99, stock: 12, status: "active", description: "Freshly picked, pesticide-free.", reviews: 14, image: "https://images.unsplash.com/photo-1519861151804-6c849e5b8d2e?w=400&q=80" },
  { name: "Raw Honey", category: "Honey", price: 13.99, stock: 5, status: "active", description: "Pure wildflower honey.", reviews: 32, image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&q=80" },

  { name: "Brown Eggs", category: "Eggs", price: 4.59, stock: 25, status: "active", description: "Farm fresh brown eggs.", reviews: 40, image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?w=400&q=80" },
  { name: "Fresh Milk", category: "Dairy", price: 2.49, stock: 30, status: "active", description: "Whole milk straight from the farm.", reviews: 13, image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80" },
  { name: "Green Spinach", category: "Leafy Vegetables", price: 3.25, stock: 7, status: "active", description: "Highly nutritious, fresh and clean.", reviews: 22, image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&q=80" },
  { name: "Carrots", category: "Vegetables", price: 2.89, stock: 18, status: "active", description: "Crisp and sweet farm carrots.", reviews: 27, image: "https://images.unsplash.com/photo-1447078806655-40579c2520d6?w=400&q=80" },
  { name: "Red Apples", category: "Fruits", price: 6.99, stock: 23, status: "active", description: "Juicy red apples.", reviews: 49, image: "https://images.unsplash.com/photo-1465101162946-4377e57745c3?w=400&q=80" },
  { name: "Plums", category: "Fruits", price: 8.25, stock: 20, status: "active", description: "Sweet, ripe plums.", reviews: 17, image: "https://images.unsplash.com/photo-1519861151804-6c849e5b8d2e?w=400&q=80" },
  { name: "Potatoes", category: "Vegetables", price: 3.15, stock: 40, status: "active", description: "Perfect potatoes for fries.", reviews: 33, image: "https://images.unsplash.com/photo-1447078806655-40579c2520d6?w=400&q=80" },
  { name: "Goat Cheese", category: "Dairy", price: 10.99, stock: 16, status: "active", description: "Rich and creamy goat cheese.", reviews: 14, image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80" },
  { name: "Pumpkin", category: "Vegetables", price: 7.25, stock: 9, status: "active", description: "Large pumpkins for cooking.", reviews: 18, image: "https://images.unsplash.com/photo-1519148246701-3dc1897a7c59?w=400&q=80" },
  { name: "Sweet Corn", category: "Grains", price: 4.25, stock: 19, status: "active", description: "Golden, sweet corn cobs.", reviews: 20, image: "https://images.unsplash.com/photo-1482062364825-616fd23b8fc1?w=400&q=80" },
  { name: "Onions", category: "Vegetables", price: 2.79, stock: 31, status: "active", description: "Red onions, sharp and spicy.", reviews: 12, image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?w=400&q=80" },
  { name: "Herbs Bundle", category: "Herbs", price: 3.99, stock: 11, status: "active", description: "Mixed bundle of organic herbs.", reviews: 19, image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&q=80" }
];

export function ProductCartProvider({ children }) {
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);

  function addProduct(newProduct) {
    setProducts([...products, newProduct]);
  }
  function addToCart(product) {
    setCart([...cart, product]);
  }
  return (
    <ProductCartContext.Provider value={{ products, addProduct, cart, addToCart }}>
      {children}
    </ProductCartContext.Provider>
  );
}
