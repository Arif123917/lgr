// src/pages/Armada.jsx

import { useState } from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

import avanza from "../assets/avanza.jpg";
import inova from "../assets/innova reborn.jpeg";
import zenix from "../assets/zenix.webp";
import brio from "../assets/brio.jpeg";
import hiace from "../assets/hiace.jpeg";
import mobil from "../assets/toyota raize gr.jpeg";
import agya from "../assets/AVANZA NEW.jpeg";
import ayla from "../assets/mobil.png";
import heroBg from "../assets/AGYA STYLX.jpeg";

function Armada() {
  const [searchTerm, setSearchTerm] = useState("");

  const dataMobil = [
    {
      id: 1,
      nama: "AVANZA / XENIA",
      harga: "Rp 375.000",
      gambar: avanza,
    },
    {
      id: 2,
      nama: "INNOVA REBORN",
      harga: "Rp 550.000",
      gambar: inova,
    },
    {
      id: 3,
      nama: "INNOVA ZENIX",
      harga: "Rp 950.000",
      gambar: zenix,
    },
    {
      id: 4,
      nama: "NEW BRIO",
      harga: "Rp 325.000",
      gambar: brio,
    },
    {
      id: 5,
      nama: "HIACE",
      harga: "Rp 1.200.000",
      gambar: hiace,
    },
    {
      id: 6,
      nama: "TOYOTA RAIZE GR",
      harga: "Rp 350.000",
      gambar: mobil,
    },
    {
      id: 7,
      nama: "AVANZA NEW",
      harga: "Rp 400.000",
      gambar: agya,
    },
    {
      id: 8,
      nama: "AGYA STYLX",
      harga: "Rp 325.000",
      gambar: ayla,
    },
  ];

  const filteredMobil = dataMobil.filter((mobil) =>
    mobil.nama.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      {/* Header */}
      <section
        className="relative overflow-hidden py-16 text-center text-white"
        style={{
          backgroundImage: `linear-gradient(rgba(8, 47, 73, 0.72), rgba(8, 47, 73, 0.72)), url(${heroBg})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-blue-950/30" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 md:px-10">
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">
            Daftar Armada Tersedia
          </h1>
          <p className="text-lg text-blue-100 md:text-xl">
            Berbagai pilihan kendaraan berkualitas untuk memenuhi kebutuhan
            perjalanan Anda
          </p>
        </div>
      </section>

      {/* Pencarian Mobil */}
      <div className="container mx-auto px-4 pb-6 sm:px-6 md:px-10">
        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-4 shadow-md border border-gray-200">
          <label
            htmlFor="searchMobil"
            className="mb-2 block text-sm font-semibold text-blue-900"
          >
            Cari Mobil
          </label>
          <input
            id="searchMobil"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Contoh: Avanza, Innova, Brio"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-700 outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200"
          />
          <p className="mt-2 text-sm text-gray-500">
            Ketik nama mobil yang Anda cari untuk memfilter daftar armada.
          </p>
        </div>
      </div>

      {/* Card Mobil */}
      <div className="container mx-auto px-4 grid gap-6 pb-10 sm:px-6 md:px-10 md:grid-cols-3 md:gap-10">
        {filteredMobil.length > 0 ? (
          filteredMobil.map((mobil) => (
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
          ))
        ) : (
          <div className="md:col-span-3 rounded-2xl bg-white p-8 text-center shadow-md border border-gray-200">
            <h2 className="text-xl font-semibold text-blue-900">
              Tidak ada mobil yang cocok
            </h2>
            <p className="mt-2 text-gray-600">
              Coba cari nama mobil lain, seperti Avanza, Innova, Brio, atau
              Pajero.
            </p>
          </div>
        )}
      </div>

      <section className="container mx-auto px-4 pb-20 sm:px-6 md:px-10">
        <div className="rounded-3xl bg-white p-8 shadow-xl border border-gray-200">
          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            Kenapa Pilih Armada Kami?
          </h2>
          <p className="text-gray-600 text-lg mb-6">
            Kami menyediakan kendaraan yang bersih, nyaman, dan siap mendukung
            perjalanan Anda dengan tarif yang jelas.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <article className="bg-gray-50 rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold mb-2">Armada Terawat</h3>
              <p className="text-gray-600">
                Mobil selalu dijaga kebersihan dan performanya agar perjalanan
                lebih aman.
              </p>
            </article>
            <article className="bg-gray-50 rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold mb-2">Harga Transparan</h3>
              <p className="text-gray-600">
                Tarif kami jelas dan tanpa biaya tersembunyi untuk setiap
                kebutuhan.
              </p>
            </article>
            <article className="bg-gray-50 rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold mb-2">Mudah Dipesan</h3>
              <p className="text-gray-600">
                Proses booking sederhana sehingga Anda bisa langsung menikmati
                perjalanan.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Armada;
