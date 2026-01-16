const ProductList = ({ products, updateQuantity, removeProduct }) => {
  return (
    <div>
      {products.map((p) => (
        <div
          key={p.id}
          className="flex justify-between items-center p-3 border-b"
        >
          <div>
            <strong>{p.name}</strong> - Qty: {p.quantity}
          </div>

          <div>
            <button
              onClick={() => updateQuantity(p.id, -1)}
              className="px-2 bg-red-400 text-white mr-2"
            >
              -
            </button>
            <button
              onClick={() => updateQuantity(p.id, 1)}
              className="px-2 bg-green-400 text-white mr-2"
            >
              +
            </button>
            <button
              onClick={() => removeProduct(p.id)}
              className="px-2 bg-gray-500 text-white"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;