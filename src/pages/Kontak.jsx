// src/pages/Kontak.jsx

import { useState } from "react";
import Navbar from "../components/Navbar";

function Kontak() {
  const lokasiDefault =
    "Jl. Bypass Bandara Int. Lombok, Penujak, Kec. Praya Bar., Kabupaten Lombok Tengah, Nusa Tenggara Bar. 83573";
  const [query, setQuery] = useState(lokasiDefault);

  const mapsUrl = `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=14&output=embed`;
  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="pt-32 text-center">
        <h1 className="text-5xl font-bold text-blue-900 mb-5">Kontak Kami</h1>
        <p className="text-xl text-gray-600">
          Hubungi kami untuk booking dan informasi lainnya
        </p>

        <div className="mt-10 space-y-4 text-xl md:text-2xl">
          <p>📞 0896-6949-7538</p>
          <a
            href={mapsSearchUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-block max-w-3xl rounded-2xl bg-white px-5 py-3 text-blue-700 shadow-sm underline transition hover:bg-blue-50 hover:text-blue-900"
          >
            📍 {lokasiDefault}
          </a>
          <p>✉️ mlaluarif@gmail.com</p>
        </div>

        <div className="max-w-5xl mx-auto mt-10 px-6">
          <div className="rounded-3xl border border-gray-200 bg-white p-4 shadow-xl">
            <div className="mb-4 flex flex-col gap-3 md:flex-row">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari lokasi di Google Maps"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-base focus:border-yellow-400 focus:outline-none"
              />
              <a
                href={mapsSearchUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-yellow-400 px-5 py-3 font-semibold text-black hover:bg-yellow-300"
              >
                Cari di Maps
              </a>
            </div>

            <div className="overflow-hidden rounded-2xl border border-gray-200">
              <iframe
                title="Lokasi Google Maps"
                src={mapsUrl}
                className="w-full h-[320px] md:h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>

        <section className="max-w-5xl mx-auto mt-10 px-6 pb-20">
          <div className="rounded-3xl bg-white p-8 shadow-xl border border-gray-200 text-left">
            <h2 className="text-3xl font-bold text-blue-900 mb-4">
              Apa yang Kami Sediakan?
            </h2>
            <p className="text-gray-600 text-lg mb-6">
              Kami siap membantu Anda dengan informasi booking, tarif, dan
              solusi transportasi yang cepat.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <article className="bg-gray-50 rounded-2xl p-6 shadow-sm">
                <h3 className="text-xl font-semibold mb-2">Booking Cepat</h3>
                <p className="text-gray-600">
                  Proses pemesanan yang simpel dan langsung dapat diikuti dengan
                  mudah.
                </p>
              </article>
              <article className="bg-gray-50 rounded-2xl p-6 shadow-sm">
                <h3 className="text-xl font-semibold mb-2">Informasi Tarif</h3>
                <p className="text-gray-600">
                  Tarif yang jelas sehingga Anda bisa menyesuaikan kebutuhan
                  perjalanan.
                </p>
              </article>
              <article className="bg-gray-50 rounded-2xl p-6 shadow-sm">
                <h3 className="text-xl font-semibold mb-2">
                  Layanan Responsif
                </h3>
                <p className="text-gray-600">
                  Kami siap menjawab pertanyaan dan membantu kebutuhan
                  transportasi Anda.
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Kontak;
