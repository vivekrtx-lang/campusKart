import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddProduct from "./pages/AddProduct";

const Navbar = () => {
  const { user, logout } = useAuth();
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-cyan-500/30 bg-[#070712]/95 px-6 py-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link
          to="/"
          className="text-xl font-black tracking-widest text-cyan-400 uppercase hover:text-cyan-300"
        >
          Campus<span className="text-pink-500">Kart</span>
        </Link>

        <div className="flex items-center gap-5 text-sm font-medium">
          {user ? (
            <>
              <Link
                to="/add-product"
                className="rounded border border-emerald-400/60 bg-emerald-500/10 px-3 py-1.5 text-emerald-300 transition hover:bg-emerald-500/20"
              >
                + Sell Item
              </Link>
              <span className="text-slate-300">
                Hi, <span className="font-semibold text-cyan-300">{user.name}</span>
              </span>
              <button
                onClick={logout}
                className="cursor-pointer rounded border border-pink-500/60 px-3 py-1.5 text-pink-400 transition hover:bg-pink-500/20"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-slate-300 transition hover:text-cyan-400"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded border border-cyan-400/60 bg-cyan-500/10 px-3.5 py-1.5 text-cyan-300 transition hover:bg-cyan-500/20"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="cyber-bg min-h-screen w-full">
          <Navbar />
          <main className="w-full px-4 py-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route
                path="/add-product"
                element={
                  <ProtectedRoute>
                    <AddProduct />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;