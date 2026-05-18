// src/pages/Booking.jsx

import Navbar from "../components/Navbar";

function Booking() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-2xl mx-auto bg-white mt-20 p-10 rounded-2xl shadow-lg">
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
          </select>

          <input type="date" className="w-full border p-4 rounded-xl" />

          <button className="w-full bg-yellow-400 hover:bg-yellow-300 py-4 rounded-xl font-bold text-lg">
            Booking Sekarang
          </button>
        </form>
      </div>
    </div>
  );
}

export default Booking;
