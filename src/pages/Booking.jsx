// src/pages/Booking.jsx

import { useState } from "react";
import Navbar from "../components/Navbar";

function Booking() {
  const [metodePembayaran, setMetodePembayaran] = useState("Transfer Bank");
  const [bankPilihan, setBankPilihan] = useState("BCA");

  const metode = ["Transfer Bank", "QRIS", "Tunai di Tempat"];
  const daftarBank = ["BCA", "BRI", "Mandiri", "BNI"];
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="mx-auto mt-10 max-w-2xl rounded-2xl bg-white p-4 shadow-lg sm:p-6 md:mt-20 md:p-10">
        <h1 className="text-4xl font-bold text-blue-900 mb-8 text-center">
          Form Booking
        </h1>

        <form className="space-y-5">
          <input
            type="text"
            placeholder="Nama Lengkap"
            className="w-full border p-4 rounded-xl"
          />

          <input
            type="text"
            placeholder="Nomor WhatsApp"
            className="w-full border p-4 rounded-xl"
          />

          <select className="w-full border p-4 rounded-xl">
            <option>Pilih Armada</option>
            <option>Avanza / Xenia</option>
            <option>Innova Reborn</option>
            <option>Innova Zenix</option>
            <option>Pajero</option>
          </select>

          <input type="date" className="w-full border p-4 rounded-xl" />

          <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200">
            <label className="block text-gray-700 font-semibold mb-3">
              Metode Pembayaran
            </label>
            <div className="grid gap-3">
              {metode.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => setMetodePembayaran(item)}
                  className={`text-left rounded-xl border px-4 py-3 transition ${
                    metodePembayaran === item
                      ? "border-yellow-400 bg-yellow-50 shadow-sm"
                      : "border-gray-200 bg-white hover:border-yellow-300"
                  }`}
                >
                  <span className="font-semibold text-gray-800">{item}</span>
                  <p className="text-sm text-gray-500">
                    Pilih metode pembayaran {item.toLowerCase()}
                  </p>
                </button>
              ))}
            </div>
            <p className="mt-3 text-sm text-blue-900">
              Metode yang dipilih: <strong>{metodePembayaran}</strong>
            </p>

            {metodePembayaran === "Transfer Bank" && (
              <div className="mt-4 rounded-xl border border-yellow-200 bg-yellow-50 p-4 text-sm text-gray-700">
                <label className="mb-2 block font-semibold text-blue-900">
                  Pilih Bank
                </label>
                <select
                  value={bankPilihan}
                  onChange={(e) => setBankPilihan(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-700 outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200"
                >
                  {daftarBank.map((bank) => (
                    <option key={bank} value={bank}>
                      {bank}
                    </option>
                  ))}
                </select>

                <p className="mt-3 font-semibold text-blue-900">
                  Nomor Rekening:
                </p>
                <p className="mt-1 text-lg font-bold text-gray-800">
                  9019-1271-2134
                </p>
                <p className="mt-1">Atas nama: LALU ARIF MAULANA</p>
                <p className="mt-1 text-xs text-gray-500">
                  Bank yang dipilih: {bankPilihan}
                </p>
              </div>
            )}

            {metodePembayaran === "QRIS" && (
              <div className="mt-4 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-gray-700">
                <p className="font-semibold text-green-800">QRIS</p>
                <p className="mt-1">Scan QRIS untuk pembayaran langsung.</p>
              </div>
            )}
          </div>

          <button className="w-full bg-yellow-400 hover:bg-yellow-300 py-4 rounded-xl font-bold text-lg">
            Booking Sekarang
          </button>
        </form>
      </div>
    </div>
  );
}

export default Booking;
