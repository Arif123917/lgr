// src/pages/TentangKami.jsx

import Navbar from "../components/Navbar";
import mobil from "../assets/mobil.png";

function TentangKami() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      {/* HERO */}
      <section className="bg-[#0D1B6B] text-white py-20">
        <div className="container mx-auto px-10 grid md:grid-cols-2 items-center gap-10">
          {/* Left */}
          <div>
            <h1 className="text-6xl font-bold mb-6">Tentang Kami</h1>

            <p className="text-lg leading-relaxed text-gray-200 mb-8">
              Lombok Transpedia adalah layanan transportasi terpercaya di Lombok
              yang menyediakan berbagai pilihan armada nyaman, aman, dan
              berkualitas untuk kebutuhan perjalanan wisata, bisnis, keluarga,
              maupun antar jemput.
            </p>

            <p className="text-lg leading-relaxed text-gray-200">
              Kami berkomitmen memberikan pelayanan terbaik dengan driver
              profesional, harga terjangkau, dan pelayanan cepat 24 jam.
            </p>
          </div>

          {/* Right */}
          <div className="flex justify-center">
            <img src={mobil} alt="mobil" className="w-[550px] object-contain" />
          </div>
        </div>
      </section>

      {/* VISI MISI */}
      <section className="py-20">
        <div className="container mx-auto px-10">
          <div className="grid md:grid-cols-2 gap-10">
            {/* VISI */}
            <div className="bg-white p-10 rounded-2xl shadow-lg">
              <h1 className="text-4xl font-bold text-blue-900 mb-6">Visi</h1>

              <p className="text-gray-600 leading-relaxed text-lg">
                Menjadi jasa transportasi terbaik dan terpercaya di Lombok
                dengan pelayanan profesional dan armada berkualitas.
              </p>
            </div>

            {/* MISI */}
            <div className="bg-white p-10 rounded-2xl shadow-lg">
              <h1 className="text-4xl font-bold text-blue-900 mb-6">Misi</h1>

              <ul className="space-y-4 text-gray-600 text-lg">
                <li>✔ Memberikan pelayanan terbaik kepada pelanggan.</li>

                <li>✔ Menyediakan armada yang aman dan nyaman.</li>

                <li>✔ Memberikan harga yang terjangkau.</li>

                <li>✔ Menjaga kepuasan dan kepercayaan pelanggan.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* KEUNGGULAN */}
      <section className="pb-20">
        <div className="container mx-auto px-10">
          {/* Title */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-blue-900 mb-4">
              Keunggulan Kami
            </h1>

            <p className="text-gray-500 text-lg">
              Kenapa pelanggan memilih Jogja Transpedia
            </p>
          </div>

          {/* Card */}
          <div className="grid md:grid-cols-3 gap-10">
            {/* Card 1 */}
            <div className="bg-white p-10 rounded-2xl shadow-lg text-center">
              <div className="text-6xl mb-6">🚖</div>

              <h2 className="text-3xl font-bold mb-4">Armada Lengkap</h2>

              <p className="text-gray-600 leading-relaxed">
                Tersedia berbagai pilihan kendaraan untuk kebutuhan perjalanan
                Anda.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-10 rounded-2xl shadow-lg text-center">
              <div className="text-6xl mb-6">👨‍✈️</div>

              <h2 className="text-3xl font-bold mb-4">Driver Profesional</h2>

              <p className="text-gray-600 leading-relaxed">
                Driver berpengalaman, ramah, dan memahami rute perjalanan.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-10 rounded-2xl shadow-lg text-center">
              <div className="text-6xl mb-6">💰</div>

              <h2 className="text-3xl font-bold mb-4">Harga Terjangkau</h2>

              <p className="text-gray-600 leading-relaxed">
                Harga kompetitif dengan kualitas pelayanan terbaik.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default TentangKami;
