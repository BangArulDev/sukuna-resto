import React from "react";
import { MENU_ITEMS } from "../data/menuItems";

const MenuItem = ({ image, title, price, description }) => (
  <div className="group relative overflow-hidden rounded-lg cursor-pointer h-96">
    <img
      src={image}
      alt={title}
      className="object-cover w-full h-full transform group-hover:scale-110 transition duration-700"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90"></div>
    <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-2 group-hover:translate-y-0 transition duration-300">
      <div className="flex justify-between items-end mb-2">
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <span className="text-[#d4af37] font-serif text-lg font-bold">
          {price}
        </span>
      </div>
      <div className="w-12 h-1 bg-[#8B0000] mb-3 group-hover:w-24 transition-all duration-300"></div>
      <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
        {description}
      </p>
    </div>
  </div>
);

const MenuSection = () => {
  const [showAll, setShowAll] = React.useState(false);

  // Show only first 3 items unless showAll is true
  const displayedItems = showAll ? MENU_ITEMS : MENU_ITEMS.slice(0, 3);

  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <section id="menu" className="py-24 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
            Hidangan Spesial
          </h2>
          <div className="w-24 h-1 bg-[#8B0000] mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-400">
            Dipilih dan disajikan oleh chef terbaik kami.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedItems.map((item) => (
            <MenuItem
              key={item.id}
              title={item.name}
              price={formatPrice(item.price)}
              description={item.description}
              image={item.image}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-[#8B0000] border-b border-[#8B0000] hover:text-white hover:border-white transition pb-1 text-sm uppercase tracking-widest font-semibold"
          >
            {showAll ? "Sembunyikan Menu" : "Lihat Menu Lengkap"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
