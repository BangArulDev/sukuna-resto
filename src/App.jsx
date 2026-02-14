import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MenuSection from "./components/MenuSection";
import ReservationForm from "./components/ReservationForm";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="font-sans antialiased bg-[#0f0f0f] text-gray-100 selection:bg-[#8B0000] selection:text-white min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <ReservationForm />
      </main>
      <Footer />
    </div>
  );
};

export default App;
