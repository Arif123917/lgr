import { Routes, Route } from "react-router-dom";

import Beranda from "../pages/Beranda";
import TentangKami from "../pages/TentangKami";
import Armada from "../pages/Armada";
import Kontak from "../pages/Kontak";
import Booking from "../pages/Booking";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Beranda />} />
      <Route path="/tentang" element={<TentangKami />} />
      <Route path="/armada" element={<Armada />} />
      <Route path="/kontak" element={<Kontak />} />
      <Route path="/booking" element={<Booking />} />
    </Routes>
  );
}

export default AppRoutes;
