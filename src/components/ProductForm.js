import { useState } from "react";

const ProductForm = ({ addProduct }) => {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) return;

    addProduct({ name, quantity });
    setName("");
    setQuantity(1);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-gray-100 rounded mb-4">
      <input
        className="border p-2 mr-2"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        min="0"
        className="border p-2 mr-2 w-20"
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
      />
      <button className="bg-blue-500 text-white px-4 py-2 rounded">
        Add
      </button>
    </form>
  );
};

export default ProductForm;