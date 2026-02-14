import React from "react";
import { ChevronRight } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center text-center px-4 overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-[#0f0f0f] z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="Restaurant Interior"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-20 max-w-4xl mx-auto animate-fade-in-up">
        <h2 className="text-[#d4af37] tracking-[0.2em] text-sm md:text-base uppercase mb-4 font-semibold">
          Authentic Japanese Cuisine
        </h2>
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
          Rasakan Kenikmatan <br />{" "}
          <span className="text-[#8B0000] italic">Legendaris</span>
        </h1>
        <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light">
          Perpaduan cita rasa tradisional Jepang dengan sentuhan modern yang
          berani. Sebuah pengalaman kuliner yang tak terlupakan.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#reservation"
            className="bg-[#8B0000] text-white px-8 py-4 border border-[#8B0000] hover:bg-transparent hover:text-[#8B0000] transition duration-300 uppercase tracking-widest text-sm font-bold flex items-center justify-center gap-2"
          >
            Book A Table <ChevronRight size={16} />
          </a>
          <a
            href="#menu"
            className="bg-transparent text-white px-8 py-4 border border-white hover:bg-white hover:text-black transition duration-300 uppercase tracking-widest text-sm font-bold"
          >
            View Menu
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
