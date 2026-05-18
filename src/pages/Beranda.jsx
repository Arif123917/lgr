import Navbar from "../components/Navbar";
import mobil from "../assets/mobil.png";

function Beranda() {
  return (
    <div className="bg-[#0D1B6B] min-h-screen text-white">
      <Navbar />

      {/* Hero */}
      <section className="container mx-auto px-10 py-20 grid md:grid-cols-2 items-center">
        {/* Left */}
        <div>
          <h1 className="text-6xl font-bold mb-6">Lombok Transport</h1>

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
    </div>
  );
}

export default Beranda;
