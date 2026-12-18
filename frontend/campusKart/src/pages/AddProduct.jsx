import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const AddProduct = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Books");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("image", image);

      await api.post("/product/add", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Product add nahi ho paya.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto mt-8 max-w-lg rounded-xl border border-emerald-500/40 bg-[#0b0b18] p-8">
      <h2 className="mb-6 text-center text-2xl font-bold tracking-wider text-emerald-400 uppercase">
        List an Item
      </h2>

      {error && (
        <div className="mb-4 rounded border border-pink-500/50 bg-pink-500/10 px-3 py-2 text-sm text-pink-300">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Title (e.g. Hero Cycle)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full rounded border border-slate-700 bg-[#06060d] px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-emerald-400"
        />
        <textarea
          placeholder="Description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          className="w-full rounded border border-slate-700 bg-[#06060d] px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-emerald-400"
        />
        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            placeholder="Price (₹)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            className="w-full rounded border border-slate-700 bg-[#06060d] px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-emerald-400"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded border border-slate-700 bg-[#06060d] px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-emerald-400"
          >
            <option value="Books">Books</option>
            <option value="Electronics">Electronics</option>
            <option value="Cycle">Cycle</option>
            <option value="Furniture">Furniture</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          required
          className="w-full rounded border border-slate-700 bg-[#06060d] px-3 py-2 text-sm text-slate-300 file:mr-4 file:rounded file:border-0 file:bg-emerald-500/20 file:px-3 file:py-1 file:text-emerald-300"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full cursor-pointer rounded bg-emerald-500 py-2.5 text-sm font-bold tracking-wider text-black uppercase transition hover:bg-emerald-400 disabled:opacity-50"
        >
          {loading ? "Uploading..." : "Add Product"}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
