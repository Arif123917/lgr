// src/pages/TentangKami.jsx

import Navbar from "../components/Navbar";
import mobil from "../assets/mobil.png";

function TentangKami() {
  const highlights = [
    "Armada bersih, nyaman, dan selalu siap digunakan",
    "Driver profesional, ramah, dan berpengalaman",
    "Layanan cepat, aman, dan transparan setiap saat",
  ];

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#eff6ff_0%,#f8fbff_45%,#eef2ff_100%)] text-slate-800">
      <Navbar />

      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0b1f5b_0%,#102a7c_45%,#173d98_100%)] text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-10 left-10 h-40 w-40 rounded-full bg-cyan-400 blur-3xl" />
          <div className="absolute bottom-0 right-10 h-52 w-52 rounded-full bg-indigo-400 blur-3xl" />
        </div>

        <div className="container mx-auto grid items-center gap-12 px-6 py-20 md:grid-cols-[1.05fr_0.95fr] md:px-10 lg:px-14">
          <div className="relative z-10">
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm uppercase tracking-[0.25em] text-cyan-100 shadow-lg shadow-black/10 backdrop-blur-md">
              Tentang Lombok Transpedia
            </span>
            <h1 className="mt-6 max-w-xl text-4xl font-black tracking-tight text-white md:text-6xl">
              Transportasi premium untuk setiap perjalanan Anda.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 md:text-xl">
              Kami hadir sebagai mitra perjalanan yang andal di Lombok,
              menghubungkan kebutuhan wisata, keluarga, dan bisnis dengan armada
              nyaman, driver profesional, dan pelayanan yang terorganisir dengan
              baik.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              {highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-slate-100 shadow-md shadow-black/10 backdrop-blur-md"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex justify-center">
            <div className="w-full max-w-xl rounded-[32px] border border-white/10 bg-white/10 p-4 shadow-2xl shadow-black/20 backdrop-blur-xl">
              <img
                src={mobil}
                alt="Armada premium Lombok Transpedia"
                className="w-full rounded-[28px] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto -mt-6 px-6 pb-16 md:px-10 lg:px-14">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { label: "Pengalaman", value: "10+ Tahun" },
            { label: "Armada Tersedia", value: "30+ Unit" },
            { label: "Layanan 24 Jam", value: "Selalu Siap" },
          ].map((stat) => (
            <article
              key={stat.label}
              className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-xl shadow-slate-200/60 backdrop-blur"
            >
              <p className="text-sm uppercase tracking-[0.25em] text-sky-700">
                {stat.label}
              </p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900">
                {stat.value}
              </h2>
            </article>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 pb-20 md:px-10 lg:px-14">
        <div className="grid gap-8 md:grid-cols-2">
          <article className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-200/70 transition duration-300 hover:-translate-y-1">
            <p className="text-sm uppercase tracking-[0.25em] text-sky-700">
              Visi
            </p>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
              Menjadi pilihan transportasi terpercaya di Lombok.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Kami menargetkan layanan yang tidak hanya aman dan nyaman, tetapi
              juga mewujudkan pengalaman perjalanan yang premium dan mudah
              diakses oleh semua pelanggan.
            </p>
          </article>

          <article className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-sky-900 p-8 text-white shadow-2xl shadow-slate-300/70 transition duration-300 hover:-translate-y-1">
            <p className="text-sm uppercase tracking-[0.25em] text-sky-100">
              Misi
            </p>
            <ul className="mt-5 space-y-4 text-lg text-slate-100">
              <li className="flex items-start gap-3">
                <span className="mt-1 text-sky-300">●</span> Memberikan
                pelayanan yang profesional, ramah, dan tepat waktu.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 text-sky-300">●</span> Menyediakan armada
                bersih, aman, dan nyaman untuk setiap kebutuhan.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 text-sky-300">●</span> Menjaga kualitas
                harga dan pengalaman pelanggan dengan standar terbaik.
              </li>
            </ul>
          </article>
        </div>
      </section>

      <section className="container mx-auto px-6 pb-20 md:px-10 lg:px-14">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-sky-700">
            Keunggulan Kami
          </p>
          <h2 className="mt-4 text-3xl font-black text-slate-900 md:text-5xl">
            Mengapa pelanggan memilih kami
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500">
            Standar pelayanan yang elegan, terukur, dan tetap ramah untuk setiap
            perjalanan.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              icon: "🚖",
              title: "Armada Lengkap",
              text: "Pilihan kendaraan yang sesuai untuk wisata, keluarga, hingga perjalanan bisnis.",
            },
            {
              icon: "👨‍✈️",
              title: "Driver Profesional",
              text: "Driver berpengalaman, sopan, dan memahami rute perjalanan dengan baik.",
            },
            {
              icon: "💎",
              title: "Pelayanan Premium",
              text: "Kualitas layanan yang terorganisir, bersih, dan memberikan rasa percaya diri.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-[28px] border border-slate-200 bg-white p-8 text-center shadow-2xl shadow-slate-200/80 transition duration-300 hover:-translate-y-1 hover:border-sky-200"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-3xl shadow-inner">
                {item.icon}
              </div>
              <h3 className="mt-6 text-2xl font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-4 text-slate-600 leading-7">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 pb-24 md:px-10 lg:px-14">
        <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-200/80 md:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-sky-700">
                Layanan Utama
              </p>
              <h2 className="mt-4 text-3xl font-black text-slate-900 md:text-4xl">
                Solusi perjalanan yang praktis dan profesional
              </h2>
              <p className="mt-4 max-w-2xl text-slate-600">
                Kami mendukung berbagai kebutuhan perjalanan dengan pendekatan
                yang rapi, aman, dan berkelas.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              [
                "Wisata",
                "Perjalanan wisata yang nyaman dengan rute praktis dan armada yang siap menemani setiap destinasi.",
              ],
              [
                "Keluarga",
                "Pilihan kendaraan aman dan nyaman untuk perjalanan bersama orang tersayang.",
              ],
              [
                "Bisnis",
                "Transportasi yang tepat untuk pertemuan, agenda penting, dan mobilitas kerja.",
              ],
            ].map(([title, text]) => (
              <article
                key={title}
                className="rounded-3xl bg-slate-50 p-6 shadow-sm ring-1 ring-slate-100 transition duration-300 hover:-translate-y-1 hover:bg-slate-100"
              >
                <h3 className="text-xl font-semibold text-slate-900">
                  {title}
                </h3>
                <p className="mt-3 text-slate-600 leading-7">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default TentangKami;
