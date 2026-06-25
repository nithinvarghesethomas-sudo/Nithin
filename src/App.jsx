import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";

import Home from "./pages/Home";
import RepairServices from "./pages/RepairServices";
import Booking from "./pages/Booking";

import ApplicationServices from "./pages/ApplicationServices";
import CCTVServices from "./pages/CCTVServices";
import ElectricalServices from "./pages/ElectricalServices";
import ITServices from "./pages/ITServices";

import WhatsAppButton from "./components/WhatsAppButton";
import FloatingActions from "./components/FloatingActions";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/repair" element={<RepairServices />} />

        <Route path="/booking" element={<Booking />} />

        <Route
          path="/application"
          element={<ApplicationServices />}
        />

        <Route
          path="/cctv"
          element={<CCTVServices />}
        />

        <Route
          path="/electrical"
          element={<ElectricalServices />}
        />

        <Route
          path="/it"
          element={<ITServices />}
        />
      </Routes>

      {/* Floating Buttons */}
      <WhatsAppButton />
      <FloatingActions />
    </BrowserRouter>
  );
}

export default App;