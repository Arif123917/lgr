// src/components/Navbar.jsx

import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md px-10 py-4 flex justify-between items-center">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <img src={logo} alt="logo" className="w-12" />

        <h1 className="text-2xl font-bold text-blue-900">
          Lombok Garage Rental Transport
        </h1>
      </div>

      {/* Menu */}
      <ul className="flex gap-10 font-medium text-black">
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

      {/* Button */}
      <Link
        to="/booking"
        className="bg-yellow-400 hover:bg-yellow-300 px-6 py-3 rounded-full font-semibold"
      >
        Booking Sekarang
      </Link>
    </nav>
  );
}

export default Navbar;
