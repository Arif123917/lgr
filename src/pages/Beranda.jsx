import Navbar from "../components/Navbar";
import mobil from "../assets/mobil.png";

function Beranda() {
  return (
    <div className="bg-[#0D1B6B] min-h-screen text-white">
      <Navbar />

      {/* Hero */}
      <section className="container mx-auto px-4 py-16 sm:px-6 md:px-10 md:py-20 grid md:grid-cols-2 items-center">
        {/* Left */}
        <div>
          <h1 className="text-4xl font-bold mb-6 sm:text-5xl md:text-6xl">
            Lombok Transport
          </h1>

          <p className="text-lg text-gray-200 leading-relaxed mb-8">
            Solusi terpercaya untuk kebutuhan transportasi Anda di Lombok.
            Nikmati perjalanan nyaman dengan armada terbaik dan driver
            berpengalaman.
          </p>

          {/* Badge */}
          <div className="flex flex-wrap gap-4 mb-10">
            <div className="bg-white/10 px-4 py-2 rounded-full border border-white/20">
              ✔ Driver Berpengalaman
            </div>

            <div className="bg-white/10 px-4 py-2 rounded-full border border-white/20">
              ✔ Armada Terawat
            </div>

            <div className="bg-white/10 px-4 py-2 rounded-full border border-white/20">
              ✔ Harga Terjangkau
            </div>
          </div>

          <button className="bg-yellow-400 text-black px-8 py-4 rounded-full font-bold hover:bg-yellow-300 transition">
            Booking Sekarang
          </button>
        </div>

        {/* Right */}
        <div className="flex justify-center mt-10 md:mt-0">
          <img src={mobil} alt="mobil" className="w-[600px] object-contain" />
        </div>
      </section>

      {/* Section tambahan di bawah Beranda */}
      <section className="container mx-auto px-4 pt-10 pb-20 sm:px-6 md:px-10">
        <div className="bg-white/8 rounded-3xl border border-white/10 p-8 mb-8 shadow-2xl">
          <p className="text-yellow-300 uppercase tracking-[0.3em] text-sm mb-3">
            Tentang Layanan Kami
          </p>
          <h2 className="text-3xl font-bold mb-4 text-white">
            Transportasi nyaman untuk perjalanan wisata, keluarga, dan bisnis
          </h2>
          <p className="text-gray-200 text-lg leading-relaxed max-w-4xl">
            Lombok Transport hadir untuk memberikan pengalaman bepergian yang
            aman, nyaman, dan hemat. Dengan armada yang selalu terawat, sopir
            profesional, serta tarif yang jelas, kami siap mendukung setiap
            perjalanan Anda di Lombok.
          </p>
        </div>

        <h2 className="text-3xl font-bold mb-6 text-white">
          Kenapa Memilih Kami
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <article className="bg-white/10 border border-white/10 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-semibold mb-3">Armada Premium</h2>
            <p className="text-gray-200 leading-relaxed">
              Pilihan kendaraan nyaman, bersih, dan siap mendukung perjalanan
              wisata, keluarga, maupun bisnis Anda.
            </p>
          </article>

          <article className="bg-white/10 border border-white/10 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-semibold mb-3">Layanan 24 Jam</h2>
            <p className="text-gray-200 leading-relaxed">
              Kami siap membantu kebutuhan transportasi Anda kapan saja dengan
              respon cepat dan pelayanan ramah.
            </p>
          </article>

          <article className="bg-white/10 border border-white/10 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-semibold mb-3">Harga Transparan</h2>
            <p className="text-gray-200 leading-relaxed">
              Informasi tarif jelas, tanpa biaya tersembunyi, sehingga Anda bisa
              booking dengan tenang.
            </p>
          </article>
        </div>

        <div className="bg-white/8 rounded-3xl border border-white/10 p-8 shadow-2xl mb-10">
          <p className="text-yellow-300 uppercase tracking-[0.3em] text-sm mb-3">
            Informasi Utama
          </p>
          <h2 className="text-3xl font-bold mb-6 text-white">
            Armada, Tentang Kami, dan Kontak kami hadir langsung di halaman ini
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <article className="bg-white/10 border border-white/10 rounded-2xl p-6 shadow-xl">
              <h3 className="text-xl font-semibold mb-3">Armada</h3>
              <p className="text-gray-200 leading-relaxed">
                Kami menyediakan berbagai pilihan kendaraan nyaman untuk wisata,
                keluarga, dan perjalanan bisnis Anda.
              </p>
            </article>

            <article className="bg-white/10 border border-white/10 rounded-2xl p-6 shadow-xl">
              <h3 className="text-xl font-semibold mb-3">Tentang Kami</h3>
              <p className="text-gray-200 leading-relaxed">
                Layanan profesional, armada terawat, dan komitmen menjaga
                kenyamanan setiap perjalanan.
              </p>
            </article>

            <article className="bg-white/10 border border-white/10 rounded-2xl p-6 shadow-xl">
              <h3 className="text-xl font-semibold mb-3">Kontak</h3>
              <p className="text-gray-200 leading-relaxed">
                Hubungi kami untuk informasi booking, tarif, dan kebutuhan
                transportasi yang Anda butuhkan.
              </p>
            </article>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-10">
          <article className="bg-white/10 border border-white/10 rounded-3xl p-8 shadow-xl">
            <p className="text-yellow-300 uppercase tracking-[0.3em] text-xs mb-3">
              Armada
            </p>
            <h3 className="text-2xl font-bold mb-4 text-white">
              Pilihan kendaraan terbaik untuk perjalanan Anda
            </h3>
            <p className="text-gray-200 leading-relaxed">
              Tersedia Avanza, Innova, Zenix, Brio, Hiace, dan Raize dengan
              tarif harian yang jelas untuk wisata, keluarga, atau kebutuhan
              bisnis.
            </p>
          </article>

          <article className="bg-white/10 border border-white/10 rounded-3xl p-8 shadow-xl">
            <p className="text-yellow-300 uppercase tracking-[0.3em] text-xs mb-3">
              Tentang Kami
            </p>
            <h3 className="text-2xl font-bold mb-4 text-white">
              Layanan profesional, aman, dan terpercaya
            </h3>
            <p className="text-gray-200 leading-relaxed">
              Kami berkomitmen memberikan pelayanan terbaik dengan driver
              profesional, armada terawat, serta harga yang terjangkau untuk
              setiap perjalanan di Lombok.
            </p>
          </article>
        </div>

        <article className="bg-white/10 border border-white/10 rounded-3xl p-8 shadow-xl">
          <p className="text-yellow-300 uppercase tracking-[0.3em] text-xs mb-3">
            Kontak
          </p>
          <h3 className="text-2xl font-bold mb-4 text-white">
            Hubungi kami untuk booking dan informasi transportasi
          </h3>
          <p className="text-gray-200 leading-relaxed mb-4">
            Anda dapat menghubungi kami melalui nomor telepon atau lokasi yang
            tersedia untuk mendapatkan informasi booking, tarif, dan kebutuhan
            transportasi lainnya.
          </p>
          <ul className="text-gray-200 space-y-2">
            <li>📞 0896-6949-7538</li>
            <li>✉️ mlaluarif@gmail.com</li>
            <li>📍 Jl. Bypass Bandara Int. Lombok, Penujak, Lombok Tengah</li>
          </ul>
        </article>
      </section>
    </div>
  );
}

export default Beranda;
