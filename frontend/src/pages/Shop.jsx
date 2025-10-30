import React, { useEffect, useState } from "react";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [visible, setVisible] = useState(20); // Show 20 at first
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5001/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  const loadMore = () => {
    setVisible((prev) => prev + 20);
  };

  return (
    <div className="max-w-7xl mx-auto px-5 py-10 bg-gray-50">
      <h1 className="text-4xl font-semibold text-center text-gray-900 mb-10">
        Shop
      </h1>

      {loading ? (
        <p className="text-center text-gray-500 text-lg">Loading products...</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {products.slice(0, visible).map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition-transform hover:-translate-y-1 cursor-pointer overflow-hidden"
            >
              <img
                loading="lazy"
                src={item.image || "/placeholder.jpg"}
                alt={item.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-medium text-gray-900 truncate">
                  {item.name}
                </h3>
                <p className="text-indigo-600 font-semibold mt-1">
                  ₹{item.price}
                </p>
                <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && visible < products.length && (
        <div className="flex justify-center mt-10">
          <button
            onClick={loadMore}
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-lg font-medium hover:bg-indigo-700 transition-all"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
};

export default Shop;
