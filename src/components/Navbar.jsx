// src/components/Navbar.jsx

import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/logo.png";

function Navbar() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav className="w-full bg-white shadow-md px-4 py-4 md:px-10 md:py-4">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src={logo} alt="logo" className="w-10 md:w-12" />

          <h1 className="text-lg font-bold text-blue-900 md:text-2xl">
            Lombok Garage Rental Transport
          </h1>
        </div>

        {/* Menu */}
        <ul className="flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-black md:gap-6 lg:gap-10 md:text-base">
          <li>
            <Link to="/" className="hover:text-blue-700">
              Beranda
            </Link>
          </li>

          <li>
            <Link to="/tentang" className="hover:text-blue-700">
              Tentang Kami
            </Link>
          </li>

          <li>
            <Link to="/armada" className="hover:text-blue-700">
              Armada
            </Link>
          </li>

          <li>
            <Link to="/kontak" className="hover:text-blue-700">
              Kontak
            </Link>
          </li>

          {isAuthenticated && (
            <>
              <li>
                <Link to="/dashboard" className="hover:text-blue-700">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-blue-700">
                  Profil
                </Link>
              </li>
            </>
          )}
        </ul>

        <div className="flex w-full flex-col items-stretch gap-3 md:w-auto md:flex-row md:items-center">
          {isAuthenticated ? (
            <button
              type="button"
              onClick={logout}
              className="rounded-full bg-blue-900 px-5 py-3 text-center font-semibold text-white transition hover:bg-blue-800 md:px-6"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="rounded-full bg-blue-900 px-5 py-3 text-center font-semibold text-white transition hover:bg-blue-800 md:px-6"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
