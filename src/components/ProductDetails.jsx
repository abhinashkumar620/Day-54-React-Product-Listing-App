import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../slices/CartSlice";
import { useNavigate } from "react-router-dom";

const ProductDetails = () => {
  const product = useSelector((state) => state.product);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!product)
    return (
      <h1 className="text-center mt-20 text-xl font-semibold text-gray-700">
        No product selected.
      </h1>
    );

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  const handleBuyNow = () => {
    dispatch(addToCart(product));
    navigate("/cart");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-300 flex justify-center items-center py-8 px-4">
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl p-6 md:p-10 flex flex-col md:flex-row gap-6 md:gap-12 border border-gray-200">
        <div className="flex-1 flex justify-center items-center bg-gray-50 rounded-2xl p-4 md:p-6 shadow-inner">
          <img
            src={product.image}
            alt={product.title}
            className="h-64 md:h-80 lg:h-[22rem] object-contain drop-shadow-lg transition-transform duration-300 hover:scale-110"
          />
        </div>

        <div className="flex-1 flex flex-col justify-between mt-6 md:mt-0">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">
              {product.title}
            </h1>
            <p className="text-gray-600 mt-4 text-base md:text-lg leading-relaxed md:max-w-md">
              {product.description}
            </p>
            <div className="mt-6 md:mt-8">
              <p className="text-3xl md:text-4xl font-extrabold text-green-600">
                ${product.price}
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between gap-4 mt-6 md:mt-10">
            <button
            onClick={handleBuyNow}
              
              className="w-full md:w-1/2 bg-green-600 text-white py-3 md:py-4 text-lg md:text-xl font-bold rounded-2xl shadow-lg hover:bg-green-700 active:scale-95 transition-all"
            >
              Add to Cart 🛒
            </button>

            <button
              onClick={handleAddToCart}
              className="w-full md:w-1/2 bg-yellow-400 text-white py-3 md:py-4 text-lg md:text-xl font-bold rounded-2xl shadow-lg hover:bg-yellow-500 active:scale-95 transition-all"
            >
              BUY NOW
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
