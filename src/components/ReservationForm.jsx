import React, { useState, useMemo } from "react";
import {
  Check,
  Clock,
  Users,
  Plus,
  Minus,
  Utensils,
  Search,
} from "lucide-react";
import { MENU_ITEMS } from "../data/menuItems";

const ReservationForm = () => {
  const [formStatus, setFormStatus] = useState("idle"); // idle, submitting, success
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    notes: "",
  });

  // State for menu selection: { [itemId]: quantity }
  const [selectedMenu, setSelectedMenu] = useState({});
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(MENU_ITEMS.map((item) => item.category)),
    ];
    return ["All", ...uniqueCategories];
  }, []);

  const filteredMenuItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchesSearch = item.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleMenuChange = (itemId, change) => {
    setSelectedMenu((prev) => {
      const currentQty = prev[itemId] || 0;
      const newQty = Math.max(0, currentQty + change);

      const newMenu = { ...prev };
      if (newQty === 0) {
        delete newMenu[itemId];
      } else {
        newMenu[itemId] = newQty;
      }
      return newMenu;
    });
  };

  const calculateTotal = () => {
    return Object.entries(selectedMenu).reduce((total, [itemId, qty]) => {
      const item = MENU_ITEMS.find((i) => i.id === parseInt(itemId));
      return total + (item ? item.price * qty : 0);
    }, 0);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus("submitting");

    // Simulate API Call
    setTimeout(() => {
      setFormStatus("success");
    }, 1500);
  };

  const resetForm = () => {
    setFormStatus("idle");
    setFormData({
      name: "",
      phone: "",
      date: "",
      time: "",
      guests: "2",
      notes: "",
    });
    setSelectedMenu({});
  };

  return (
    <section
      id="reservation"
      className="py-24 relative bg-zinc-900 overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1528164344705-47542687000d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          className="object-cover w-full h-full grayscale"
          alt="Background Texture"
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="bg-[#1a1a1a]/80 backdrop-blur-md p-8 md:p-12 rounded-xl shadow-2xl border-t-4 border-[#8B0000]">
          {formStatus === "success" ? (
            <div className="text-center py-10 animate-fade-in">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-900/50 text-green-400 mb-6 border border-green-700">
                <Check size={40} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mb-2">
                Reservasi Diterima!
              </h3>
              <p className="text-gray-300">
                Terima kasih,{" "}
                <span className="text-[#d4af37] font-bold">
                  {formData.name}
                </span>
                .
              </p>
              <p className="text-gray-400 mt-2">
                Kami telah mencatat reservasi Anda untuk {formData.guests} orang
                pada {formData.date}.
              </p>

              {/* Order Summary in Success Message */}
              {Object.keys(selectedMenu).length > 0 && (
                <div className="mt-6 bg-black/40 p-4 rounded-lg max-w-md mx-auto text-left">
                  <h4 className="text-[#8B0000] font-bold text-sm uppercase tracking-wider mb-2 border-b border-gray-700 pb-2">
                    Pre-order Menu
                  </h4>
                  <ul className="space-y-1 mb-2">
                    {Object.entries(selectedMenu).map(([itemId, qty]) => {
                      const item = MENU_ITEMS.find(
                        (i) => i.id === parseInt(itemId),
                      );
                      return item ? (
                        <li
                          key={itemId}
                          className="flex justify-between text-sm text-gray-300"
                        >
                          <span>
                            {qty}x {item.name}
                          </span>
                          <span>{formatPrice(item.price * qty)}</span>
                        </li>
                      ) : null;
                    })}
                  </ul>
                  <div className="flex justify-between font-bold text-[#d4af37] border-t border-gray-700 pt-2">
                    <span>Total Estimasi:</span>
                    <span>{formatPrice(calculateTotal())}</span>
                  </div>
                </div>
              )}

              <button
                onClick={resetForm}
                className="mt-8 text-sm text-[#8B0000] hover:text-white underline font-semibold"
              >
                Buat reservasi baru
              </button>
            </div>
          ) : (
            <>
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-2">
                  Reservasi Meja
                </h2>
                <p className="text-gray-400">
                  Silakan isi formulir di bawah ini untuk mengamankan tempat
                  Anda.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Personal Info Section */}
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-400 mb-1"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-black/50 border border-gray-700 rounded-md px-4 py-3 text-white placeholder-gray-600 focus:border-[#8B0000] focus:ring-1 focus:ring-[#8B0000] outline-none transition"
                        placeholder="Ryomen Sukuna"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-gray-400 mb-1"
                      >
                        Nomor WhatsApp
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-black/50 border border-gray-700 rounded-md px-4 py-3 text-white placeholder-gray-600 focus:border-[#8B0000] focus:ring-1 focus:ring-[#8B0000] outline-none transition"
                        placeholder="0812..."
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label
                        htmlFor="date"
                        className="block text-sm font-medium text-gray-400 mb-1"
                      >
                        Tanggal
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          id="date"
                          required
                          value={formData.date}
                          onChange={handleChange}
                          min={new Date().toISOString().split("T")[0]}
                          className="w-full bg-black/50 border border-gray-700 rounded-md px-4 py-3 text-white placeholder-gray-600 focus:border-[#8B0000] focus:ring-1 focus:ring-[#8B0000] outline-none transition [color-scheme:dark]"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="time"
                        className="block text-sm font-medium text-gray-400 mb-1"
                      >
                        Waktu
                      </label>
                      <div className="relative">
                        <select
                          id="time"
                          required
                          value={formData.time}
                          onChange={handleChange}
                          className="w-full bg-black/50 border border-gray-700 rounded-md px-4 py-3 text-white focus:border-[#8B0000] focus:ring-1 focus:ring-[#8B0000] outline-none transition appearance-none"
                        >
                          <option value="" disabled>
                            Pilih Jam
                          </option>
                          <option value="17:00">17:00</option>
                          <option value="18:00">18:00</option>
                          <option value="19:00">19:00</option>
                          <option value="20:00">20:00</option>
                          <option value="21:00">21:00</option>
                        </select>
                        <Clock
                          className="absolute right-3 top-3.5 text-gray-500 pointer-events-none"
                          size={18}
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="guests"
                        className="block text-sm font-medium text-gray-400 mb-1"
                      >
                        Jumlah Orang
                      </label>
                      <div className="relative">
                        <select
                          id="guests"
                          required
                          value={formData.guests}
                          onChange={handleChange}
                          className="w-full bg-black/50 border border-gray-700 rounded-md px-4 py-3 text-white focus:border-[#8B0000] focus:ring-1 focus:ring-[#8B0000] outline-none transition appearance-none"
                        >
                          <option value="1">1 Orang</option>
                          <option value="2">2 Orang</option>
                          <option value="3">3 Orang</option>
                          <option value="4">4 Orang</option>
                          <option value="5+">Lebih dari 5</option>
                        </select>
                        <Users
                          className="absolute right-3 top-3.5 text-gray-500 pointer-events-none"
                          size={18}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pre-order Menu Section */}
                <div className="border-t border-gray-800 pt-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <Utensils className="text-[#8B0000]" size={20} />
                      <h3 className="text-xl font-serif font-bold text-white">
                        Pre-order Menu
                      </h3>
                    </div>
                    {Object.keys(selectedMenu).length > 0 && (
                      <span className="text-sm text-[#d4af37] font-bold">
                        {Object.keys(selectedMenu).length} item dipilih
                      </span>
                    )}
                  </div>

                  {/* Search and Category Filter */}
                  <div className="mb-6 space-y-4">
                    <div className="relative">
                      <Search
                        className="absolute left-3 top-3 text-gray-500"
                        size={18}
                      />
                      <input
                        type="text"
                        placeholder="Cari menu..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-black/30 border border-gray-700 rounded-lg pl-10 pr-4 py-2.5 text-white placeholder-gray-500 focus:border-[#8B0000] focus:ring-1 focus:ring-[#8B0000] outline-none transition text-sm"
                      />
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                      {categories.map((category) => (
                        <button
                          key={category}
                          type="button"
                          onClick={() => setActiveCategory(category)}
                          className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                            activeCategory === category
                              ? "bg-[#8B0000] text-white"
                              : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                          }`}
                        >
                          {category === "All" ? "Semua" : category}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Scrollable Menu List */}
                  <div className="max-h-[400px] overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                    {filteredMenuItems.length > 0 ? (
                      filteredMenuItems.map((item) => (
                        <div
                          key={item.id}
                          className={`bg-black/40 rounded-lg p-3 flex items-center gap-3 transition duration-300 border ${selectedMenu[item.id] ? "border-[#8B0000]/50 bg-[#8B0000]/5" : "border-transparent hover:border-gray-800"}`}
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-14 h-14 rounded object-cover bg-gray-800"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-white text-sm truncate">
                              {item.name}
                            </h4>
                            <p className="text-[#d4af37] text-xs">
                              {formatPrice(item.price)}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 bg-zinc-900 rounded-full px-2 py-1 border border-gray-700 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleMenuChange(item.id, -1)}
                              className="w-6 h-6 rounded-full bg-gray-800 text-white hover:bg-[#8B0000] flex items-center justify-center transition disabled:opacity-50 disabled:hover:bg-gray-800"
                              disabled={!selectedMenu[item.id]}
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-4 text-center font-bold text-white text-sm">
                              {selectedMenu[item.id] || 0}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleMenuChange(item.id, 1)}
                              className="w-6 h-6 rounded-full bg-gray-800 text-white hover:bg-[#8B0000] flex items-center justify-center transition"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-gray-500 text-sm">
                        Menu tidak ditemukan.
                      </div>
                    )}
                  </div>

                  {calculateTotal() > 0 && (
                    <div className="mt-6 flex justify-between items-center bg-[#8B0000]/10 border border-[#8B0000]/30 p-4 rounded-lg">
                      <span className="text-gray-300 font-medium">
                        Total Estimasi Pesanan
                      </span>
                      <span className="text-xl font-bold text-[#d4af37]">
                        {formatPrice(calculateTotal())}
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="notes"
                    className="block text-sm font-medium text-gray-400 mb-1"
                  >
                    Permintaan Khusus (Opsional)
                  </label>
                  <textarea
                    id="notes"
                    rows="3"
                    value={formData.notes}
                    onChange={handleChange}
                    className="w-full bg-black/50 border border-gray-700 rounded-md px-4 py-3 text-white placeholder-gray-600 focus:border-[#8B0000] focus:ring-1 focus:ring-[#8B0000] outline-none transition"
                    placeholder="Ulang tahun, alergi, area smoking, dll."
                  ></textarea>
                </div>

                <div className="text-center pt-4">
                  <button
                    type="submit"
                    disabled={formStatus === "submitting"}
                    className="w-full md:w-auto bg-[#8B0000] text-white px-10 py-4 rounded font-bold uppercase tracking-widest hover:bg-red-900 transition duration-300 shadow-lg transform hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mx-auto"
                  >
                    {formStatus === "submitting"
                      ? "Memproses..."
                      : "Konfirmasi Reservasi"}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default ReservationForm;
