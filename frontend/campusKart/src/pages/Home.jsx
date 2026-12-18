import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const [products, setProducts] = useState([]);
  const { user } = useAuth();

  const fetchProducts = async () => {
    try {
      const res = await api.get("/product");
      setProducts(res.data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/product/${id}`);
      setProducts((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Delete fail ho gaya.");
    }
  };

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-8 flex items-end justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-bold tracking-wider text-cyan-400 uppercase">
            Live Listings
          </h2>
          <p className="text-sm text-slate-400">
            Buy and sell directly inside campus
          </p>
        </div>
        <span className="text-xs font-mono text-emerald-400">
          {products.length} ITEMS
        </span>
      </div>

      {products.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-700 py-16 text-center text-slate-400">
          Abhi koi product listed nahi hai.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div
              key={product._id}
              className="flex flex-col overflow-hidden rounded-xl border border-cyan-500/25 bg-[#0b0b18] transition hover:border-cyan-400/70"
            >
              <img
                src={product.image}
                alt={product.title}
                className="h-48 w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="rounded bg-cyan-500/15 px-2 py-0.5 text-xs font-medium text-cyan-300">
                    {product.category}
                  </span>
                  <span className="text-lg font-bold text-emerald-400">
                    ₹{product.price}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-slate-100">
                  {product.title}
                </h3>
                <p className="mt-1 flex-1 text-sm text-slate-400">
                  {product.description}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3 text-xs text-slate-400">
                  <span>Seller: {product.seller?.name}</span>
                  {user && user._id === product.seller?._id && (
                    <button
                      onClick={() => handleDelete(product._id)}
                      className="cursor-pointer rounded border border-pink-500/50 px-2.5 py-1 text-pink-400 transition hover:bg-pink-500/20"
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
