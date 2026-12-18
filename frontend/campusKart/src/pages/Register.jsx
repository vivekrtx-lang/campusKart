import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post("/auth/register", { name, email, password });
      setUser(res.data.user);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration fail ho gaya.");
    }
  };

  return (
    <div className="mx-auto mt-12 max-w-md rounded-xl border border-pink-500/40 bg-[#0b0b18] p-8 neon-border-pink">
      <h2 className="mb-1 text-center text-2xl font-bold tracking-wider text-pink-400">
        CREATE ACCOUNT
      </h2>
      <p className="mb-6 text-center text-xs tracking-widest text-slate-400 uppercase">
        Join CampusKart
      </p>

      {error && (
        <div className="mb-4 rounded border border-pink-500/50 bg-pink-500/10 px-3 py-2 text-sm text-pink-300">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-xs tracking-wider text-slate-400 uppercase">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Vivek Mishra"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded border border-slate-700 bg-[#06060d] px-3 py-2.5 text-sm text-slate-100 outline-none transition focus:border-pink-400"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs tracking-wider text-slate-400 uppercase">
            Email
          </label>
          <input
            type="email"
            placeholder="you@campus.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded border border-slate-700 bg-[#06060d] px-3 py-2.5 text-sm text-slate-100 outline-none transition focus:border-pink-400"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs tracking-wider text-slate-400 uppercase">
            Password
          </label>
          <input
            type="password"
            placeholder="Min 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full rounded border border-slate-700 bg-[#06060d] px-3 py-2.5 text-sm text-slate-100 outline-none transition focus:border-pink-400"
          />
        </div>

        <button
          type="submit"
          className="w-full cursor-pointer rounded bg-pink-500 py-2.5 text-sm font-bold tracking-wider text-black uppercase transition hover:bg-pink-400"
        >
          Register
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-400">
        Pehle se account hai?{" "}
        <Link
          to="/login"
          className="font-semibold text-cyan-400 hover:underline"
        >
          Login karo
        </Link>
      </p>
    </div>
  );
};

export default Register;
