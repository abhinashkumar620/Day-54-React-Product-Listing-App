import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { addProduct } from "../slices/ProductSlice";
import { useDispatch } from "react-redux";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("https://fakestoreapi.com/products");
        setProducts(response.data);
      } catch (err) {
        setError("Failed to load products.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const openProduct = (item) => {
    dispatch(addProduct(item));
    navigate("/product-details");
  };

  if (loading)
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-100 text-gray-700 text-xl">
        Loading products...
      </div>
    );

  if (error)
    return (
      <h1 className="min-h-screen flex justify-center items-center text-red-600 text-xl">
        {error}
      </h1>
    );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200 py-10 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition duration-300 p-4 cursor-pointer border border-gray-200 flex flex-col"
            >
              {/* Product Image */}
              <div className="h-40 flex justify-center items-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full object-contain drop-shadow-md transition-transform duration-300 hover:scale-110"
                />
              </div>

              {/* Title */}
              <h3 className="font-semibold text-sm sm:text-base mt-3 text-gray-800 line-clamp-2">
                {item.title}
              </h3>

              {/* Category */}
              <p className="text-gray-500 text-xs capitalize mt-1">
                {item.category}
              </p>

              {/* Price */}
              <p className="text-green-600 font-bold text-lg mt-2">
                ${item.price}
              </p>

              {/* View Item Button */}
              <button
                onClick={() => openProduct(item)}
                className="mt-auto bg-green-600 text-white py-2 rounded-xl text-sm font-semibold hover:bg-green-700 active:scale-95 transition shadow"
              >
                View Item
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
