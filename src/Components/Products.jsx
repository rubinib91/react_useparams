import { useNavigate } from "react-router-dom";

const Products = () => {
  const navigate = useNavigate();

  const products = [
    { id: 1, name: "Mobile", price: 15000 },
    { id: 2, name: "Laptop", price: 50000 },
    { id: 3, name: "Headphones", price: 2000 }
  ];

  const handleClick = (product) => {
    navigate(`/product/${product.id}`, { state: product });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h2 className="text-3xl font-bold mb-6">🛍 Products List</h2>

      <div className="grid gap-4 w-full max-w-md">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white p-4 rounded-lg shadow-md flex justify-between items-center"
          >
            <div>
              <h3 className="text-xl font-semibold">{product.name}</h3>
              <p className="text-gray-500">₹{product.price}</p>
            </div>

            <button
              onClick={() => handleClick(product)}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              View
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
