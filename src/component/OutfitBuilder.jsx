import { useState } from "react";
import { CLOTHING } from "../data/clothing";

export default function OutfitBuilder({ onAddToCart = () => {} }) {
  const tops = CLOTHING.filter((item) =>
    ["Camiseta", "Camisa", "Buzo"].includes(item.category)
  );
  const bottoms = CLOTHING.filter((item) => item.category === "Pantalón");
  const layers = CLOTHING.filter((item) => item.category === "Chaqueta");

  const [selectedTopId, setSelectedTopId] = useState(tops[0]?.id ?? 2);
  const [selectedBottomId, setSelectedBottomId] = useState(
    bottoms[0]?.id ?? 3
  );
  const [selectedLayerId, setSelectedLayerId] = useState(layers[0]?.id ?? 1);
  const [size, setSize] = useState("M");

  const topItem = tops.find((i) => i.id === selectedTopId) ?? tops[0];
  const bottomItem =
    bottoms.find((i) => i.id === selectedBottomId) ?? bottoms[0];
  const layerItem = layers.find((i) => i.id === selectedLayerId) ?? layers[0];

  const bundleItems = [topItem, bottomItem, layerItem].filter(Boolean);
  const rawTotal = bundleItems.reduce((sum, item) => sum + item.price, 0);
  const bundlePrice = Math.round(rawTotal * 0.9);

  const handleAddBundle = () => {
    bundleItems.forEach((item) => {
      const img =
        Array.isArray(item.images) && item.images.length > 0
          ? item.images[0]
          : item.image;
      onAddToCart({ ...item, image: img }, size);
    });
  };

  return (
    <section
      id="outfit-builder"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14"
    >
      <div className="bg-zinc-950 text-white rounded-3xl p-6 sm:p-8 border border-zinc-800">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400">
              Combo 10% OFF
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
              Arma Tu Outfit Completo
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-zinc-400">Talla:</span>
            {["S", "M", "L", "XL"].map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`px-3 py-1 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                  size === s
                    ? "bg-amber-400 text-zinc-950"
                    : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
            <label className="text-xs font-bold uppercase text-amber-400 block mb-2">
              1. Parte Superior
            </label>
            <select
              value={selectedTopId}
              onChange={(e) => setSelectedTopId(Number(e.target.value))}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-sm text-white"
            >
              {tops.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} (${item.price.toLocaleString("es-CO")})
                </option>
              ))}
            </select>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
            <label className="text-xs font-bold uppercase text-amber-400 block mb-2">
              2. Parte Inferior
            </label>
            <select
              value={selectedBottomId}
              onChange={(e) => setSelectedBottomId(Number(e.target.value))}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-sm text-white"
            >
              {bottoms.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} (${item.price.toLocaleString("es-CO")})
                </option>
              ))}
            </select>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
            <label className="text-xs font-bold uppercase text-amber-400 block mb-2">
              3. Chaqueta / Capa
            </label>
            <select
              value={selectedLayerId}
              onChange={(e) => setSelectedLayerId(Number(e.target.value))}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-sm text-white"
            >
              {layers.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} (${item.price.toLocaleString("es-CO")})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-zinc-800">
          <div>
            <p className="text-xs text-zinc-400 line-through">
              Valor individual: ${rawTotal.toLocaleString("es-CO")}
            </p>
            <p className="text-2xl font-black text-emerald-400">
              Combo: ${bundlePrice.toLocaleString("es-CO")}{" "}
              <span className="text-xs font-bold text-zinc-300">
                (Talla {size})
              </span>
            </p>
          </div>

          <button
            onClick={handleAddBundle}
            className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl transition cursor-pointer"
          >
            Agregar Conjunto a la Bolsa
          </button>
        </div>
      </div>
    </section>
  );
}
