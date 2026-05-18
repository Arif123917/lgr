// src/pages/Kontak.jsx

import Navbar from "../components/Navbar";

function Kontak() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="pt-32 text-center">
        <h1 className="text-5xl font-bold text-blue-900 mb-5">Kontak Kami</h1>

        <p className="text-xl text-gray-600">
          Hubungi kami untuk booking dan informasi lainnya
        </p>

        <div className="mt-10 space-y-4 text-2xl">
          <p>📞 0896-6949-7538</p>
          <p>📍 Sewa Mobil,Montor Lombok Airport Indonesia</p>
          <p>✉️ mlaluari@gmail.com</p>
        </div>
      </div>
    </div>
  );
}

export default Kontak;
