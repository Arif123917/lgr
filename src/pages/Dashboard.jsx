import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <section className="mx-auto mt-16 max-w-6xl px-4 pb-20 sm:px-6 md:px-10">
        <div className="rounded-[32px] border border-gray-200 bg-white p-10 shadow-2xl">
          <div className="mb-10">
            <span className="text-sm uppercase tracking-[0.35em] text-sky-700">
              Dashboard Pengguna
            </span>
            <h1 className="mt-4 text-4xl font-bold text-blue-900">
              Halo, {user?.name}
            </h1>
            <p className="mt-3 text-gray-600">
              Selamat datang di dashboard Anda. Dari sini Anda dapat melihat
              profil, membuat booking, dan mengelola layanan Anda.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Link
              to="/profile"
              className="rounded-3xl border border-slate-200 bg-sky-50 p-6 text-center transition hover:bg-sky-100"
            >
              <h2 className="text-xl font-semibold text-blue-900 mb-3">
                Profil Saya
              </h2>
              <p className="text-gray-600">
                Lihat dan perbarui data akun Anda.
              </p>
            </Link>
            <Link
              to="/booking"
              className="rounded-3xl border border-slate-200 bg-amber-50 p-6 text-center transition hover:bg-amber-100"
            >
              <h2 className="text-xl font-semibold text-blue-900 mb-3">
                Booking
              </h2>
              <p className="text-gray-600">
                Buat pemesanan armada langsung dari sini.
              </p>
            </Link>
            <Link
              to="/kontak"
              className="rounded-3xl border border-slate-200 bg-emerald-50 p-6 text-center transition hover:bg-emerald-100"
            >
              <h2 className="text-xl font-semibold text-blue-900 mb-3">
                Kontak
              </h2>
              <p className="text-gray-600">
                Dapatkan informasi kontak dan lokasi kami.
              </p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
