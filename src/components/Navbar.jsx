// src/components/Navbar.jsx

import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function Navbar() {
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
        </ul>

        {/* Action Buttons */}
        <div className="flex w-full flex-col items-stretch gap-3 md:w-auto md:flex-row md:items-center">
          <a
            href="https://wa.me/6289669497538"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-green-500 px-5 py-3 text-center font-semibold text-white transition hover:bg-green-400 md:px-6"
          >
            WhatsApp
          </a>

          <Link
            to="/booking"
            className="rounded-full bg-yellow-400 px-5 py-3 text-center font-semibold text-black transition hover:bg-yellow-300 md:px-6"
          >
            Booking Sekarang
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
