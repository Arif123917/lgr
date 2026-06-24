import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const auth = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = auth.register(name.trim(), email.trim(), password.trim());

    if (!result.success) {
      setError(result.message);
      return;
    }

    navigate("/dashboard", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="mx-auto mt-16 max-w-md rounded-3xl bg-white p-8 shadow-xl border border-gray-200">
        <h1 className="text-3xl font-bold text-blue-900 mb-3">Daftar</h1>
        <p className="text-sm text-gray-600 mb-8">
          Buat akun untuk mengakses dashboard dan fitur personal Anda.
        </p>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm font-semibold text-gray-700">
              Nama Lengkap
            </span>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Nama Lengkap"
              className="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200"
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-gray-700">Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="contoh@domain.com"
              className="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200"
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-gray-700">
              Password
            </span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Masukkan password"
              className="mt-2 w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200"
            />
          </label>

          {error && (
            <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-red-700">
              {error}
            </div>
          )}

          <button className="w-full rounded-2xl bg-yellow-400 px-5 py-3 text-black font-semibold transition hover:bg-yellow-300">
            Daftar Sekarang
          </button>
        </form>

        <p className="mt-6 text-sm text-gray-600">
          Sudah punya akun? Silakan masuk untuk melanjutkan.
        </p>

        <div className="mt-4 flex flex-col gap-3 text-center text-sm text-gray-500">
          <Link
            to="/login"
            className="font-semibold text-blue-900 hover:text-blue-700"
          >
            Masuk ke Akun
          </Link>
          <Link
            to="/"
            className="font-semibold text-blue-900 hover:text-blue-700"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
