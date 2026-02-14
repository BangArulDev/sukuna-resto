import React from "react";
import { MapPin, Clock, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer
      id="contact"
      className="bg-black py-16 border-t border-gray-900 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          <div>
            <div className="flex items-center justify-center md:justify-start gap-2 mb-6">
              <MapPin className="text-[#8B0000]" size={20} />
              <h4 className="text-[#8B0000] font-bold uppercase tracking-widest">
                Lokasi
              </h4>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Jalan Shibuya No. 20
              <br />
              Jakarta Selatan, 12430
              <br />
              Indonesia
            </p>
            <div className="mt-4">
              <a
                href="#"
                className="text-sm text-gray-500 hover:text-white inline-flex items-center gap-1 transition"
              >
                Lihat di Google Maps
              </a>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-center md:justify-start gap-2 mb-6">
              <Clock className="text-[#8B0000]" size={20} />
              <h4 className="text-[#8B0000] font-bold uppercase tracking-widest">
                Jam Buka
              </h4>
            </div>
            <ul className="text-gray-300 space-y-2">
              <li className="flex justify-between md:justify-start gap-8">
                <span className="w-24">Senin - Jum</span>
                <span>17:00 - 23:00</span>
              </li>
              <li className="flex justify-between md:justify-start gap-8">
                <span className="w-24">Sabtu - Ming</span>
                <span>16:00 - 00:00</span>
              </li>
            </ul>
          </div>

          <div>
            <div className="flex items-center justify-center md:justify-start gap-2 mb-6">
              <Phone className="text-[#8B0000]" size={20} />
              <h4 className="text-[#8B0000] font-bold uppercase tracking-widest">
                Kontak
              </h4>
            </div>
            <p className="text-gray-300 mb-2">+62 812-3456-7890</p>
            <p className="text-gray-300 mb-6">info@sukunaresto.com</p>

            <div className="flex space-x-6 justify-center md:justify-start mt-6">
              {/* Using generic placeholders for social icons if brand icons not available in standard import */}
              <a
                href="#"
                className="text-gray-500 hover:text-[#8B0000] transition"
              >
                Instagram
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-[#8B0000] transition"
              >
                TikTok
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-[#8B0000] transition"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-900 mt-12 pt-8 text-center">
          <p className="text-gray-600 text-sm">
            &copy; 2024 Sukuna Resto. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
