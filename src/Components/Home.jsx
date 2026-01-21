import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center p-6">
      <div className="bg-white rounded-xl shadow-xl p-10 max-w-md w-full text-center">
        <h1 className="text-4xl font-bold mb-4 text-gray-800">
          Welcome to Shop
        </h1>

        <p className="text-gray-600 mb-6">
     
          Click below to view
        </p>

        <button
          onClick={() => navigate("/products")}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-blue-700 transition"
        >
          View Products
        </button>
      </div>
    </div>
  );
};

export default Home;
