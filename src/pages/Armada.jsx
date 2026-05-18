// src/pages/Armada.jsx

import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

import avanza from "../assets/avanza.jpg";
import inova from "../assets/inova.jpg";
import zenix from "../assets/zenix.webp";

function Armada() {
  const dataMobil = [
    {
      id: 1,
      nama: "Avanza / Xenia",
      harga: "Rp 550.000",
      gambar: avanza,
    },
    {
      id: 2,
      nama: "Innova Reborn",
      harga: "Rp 750.000",
      gambar: inova,
    },
    {
      id: 3,
      nama: "Innova Zenix",
      harga: "Rp 1.300.000",
      gambar: zenix,
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      {/* Header */}
      <div className="text-center py-14">
        <h1 className="text-5xl font-bold text-blue-900 mb-4">
          Daftar Armada Tersedia
        </h1>

        <p className="text-gray-600 text-lg">
          Berbagai pilihan kendaraan berkualitas untuk memenuhi kebutuhan
          perjalanan Anda
        </p>
      </div>

      {/* Card Mobil */}
      <div className="container mx-auto px-10 grid md:grid-cols-3 gap-10 pb-20">
        {dataMobil.map((mobil) => (
          <div
            key={mobil.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300"
          >
            {/* Gambar */}
            <div className="p-6">
              <img
                src={mobil.gambar}
                alt={mobil.nama}
                className="w-full h-[220px] object-contain"
              />
            </div>

            {/* Isi */}
            <div className="px-6 pb-6">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-2xl font-bold text-gray-800">
                  {mobil.nama}
                </h2>

                <span className="text-yellow-400 text-xl">★★★★★</span>
              </div>

              <h3 className="text-yellow-500 text-2xl font-bold mb-5">
                {mobil.harga}
                <span className="text-gray-500 text-base font-normal">
                  /hari
                </span>
              </h3>

              {/* Button Booking */}
              <Link
                to="/booking"
                className="block text-center bg-yellow-400 hover:bg-yellow-300 text-black py-3 rounded-xl font-bold transition"
              >
                Booking Sekarang
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Armada;
