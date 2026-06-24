import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="mx-auto mt-16 max-w-5xl px-4 py-10 sm:px-6 md:px-10">
        <div className="rounded-[32px] border border-gray-200 bg-white p-8 shadow-2xl">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-blue-900">Profil Saya</h1>
              <p className="mt-2 text-gray-600">
                Informasi dasar akun dan akses ke pengaturan pribadi.
              </p>
            </div>
            <Link
              to="/dashboard"
              className="rounded-full bg-yellow-400 px-5 py-3 text-black font-semibold hover:bg-yellow-300"
            >
              Kembali ke Dashboard
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-gray-200 bg-slate-50 p-6">
              <h2 className="text-xl font-semibold text-blue-900 mb-4">
                Data Pengguna
              </h2>
              <p className="text-gray-700">
                <span className="font-semibold text-slate-900">Nama:</span>{" "}
                {user?.name}
              </p>
              <p className="mt-4 text-gray-700">
                <span className="font-semibold text-slate-900">Email:</span>{" "}
                {user?.email}
              </p>
              <p className="mt-4 text-gray-700">
                <span className="font-semibold text-slate-900">
                  Member sejak:
                </span>{" "}
                {user?.memberSince}
              </p>
            </div>

            <div className="rounded-3xl border border-gray-200 bg-white p-6">
              <h2 className="text-xl font-semibold text-blue-900 mb-4">
                Tentang Akun
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Akun ini menggunakan autentikasi sederhana untuk demo. Anda
                dapat melihat data akun dan kembali ke dashboard kapan saja.
              </p>
              <div className="mt-6 rounded-3xl bg-blue-50 p-5 text-sm text-blue-900">
                <p className="font-semibold">Catatan:</p>
                <p className="mt-2">
                  Ini adalah sistem login ringan yang tidak tersambung ke
                  backend.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
