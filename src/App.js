import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import { useProducts } from "./hooks/useProducts";

function App() {
  const { products, addProduct, updateQuantity, removeProduct } = useProducts();

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">Product Management</h1>
      <ProductForm addProduct={addProduct} />
      <ProductList
        products={products}
        updateQuantity={updateQuantity}
        removeProduct={removeProduct}
      />
    </div>
  );
}

export default App;