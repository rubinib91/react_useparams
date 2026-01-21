import { useParams, useLocation, useNavigate } from "react-router-dom";

const Productslist = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const product = location.state;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">📦 Product Details</h2>

        <p className="text-gray-600 mb-2">ID: {id}</p>
        <p className="text-lg font-semibold">
          Name: {product?.name}
        </p>
        <p className="text-lg text-green-600 font-bold">
          Price: ₹{product?.price}
        </p>

        <button
          onClick={() => navigate(-1)}
          className="mt-6 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          ⬅ Back
        </button>
      </div>
    </div>
  );
};

export default Productslist;
