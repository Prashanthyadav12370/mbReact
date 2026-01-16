import { useState } from "react";

export const useProducts = () => {
  const [products, setProducts] = useState([]);

  const addProduct = (product) => {
    setProducts([...products, { ...product, id: Date.now() }]);
  };

  const updateQuantity = (id, amount) => {
    setProducts((prev) =>
      prev
        .map((p) =>
          p.id === id ? { ...p, quantity: p.quantity + amount } : p
        )
        .filter((p) => p.quantity > 0)
    );
  };

  const removeProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return { products, addProduct, updateQuantity, removeProduct };
};