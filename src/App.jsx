import { useState } from "react";
import Navbar from "./component/Navbar";
import Hero from "./component/Hero";
import Homecard from "./component/Homecard";
import ClothingListings from "./component/ClothingListings";
import OutfitBuilder from "./component/OutfitBuilder";
import SizeGuide from "./component/SizeGuide";

export default function App() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderDone, setOrderDone] = useState(false);

  const handleAddToCart = (item, size) => {
    setOrderDone(false);
    setCart((prev) => {
      const existing = prev.find(
        (entry) => entry.id === item.id && entry.size === size
      );
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id && entry.size === size
            ? { ...entry, qty: entry.qty + 1 }
            : entry
        );
      }
      return [...prev, { ...item, size, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQty = (id, size, delta) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.id === id && entry.size === size
            ? { ...entry, qty: entry.qty + delta }
            : entry
        )
        .filter((entry) => entry.qty > 0)
    );
  };

  const totalItems = cart.reduce((sum, entry) => sum + entry.qty, 0);
  const totalPrice = cart.reduce(
    (sum, entry) => sum + entry.price * entry.qty,
    0
  );

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 flex flex-col">
      <Navbar cartCount={totalItems} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <Hero onQuickSearch={(cat) => setSelectedCategory(cat)} />
        <Homecard onSelectCategory={(cat) => setSelectedCategory(cat)} />
        <ClothingListings
          search={search}
          setSearch={setSearch}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          onAddToCart={handleAddToCart}
        />
        <OutfitBuilder onAddToCart={handleAddToCart} />
        <SizeGuide />
      </main>

      {isCartOpen && (
        <div
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-zinc-200">
                <h2 className="text-xl font-black uppercase">
                  Tu Bolsa ({totalItems})
                </h2>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="text-zinc-500 hover:text-zinc-950 font-bold text-lg cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {orderDone ? (
                <div className="mt-10 bg-emerald-50 border border-emerald-200 rounded-2xl p-5 text-center">
                  <p className="font-black text-emerald-900 text-base">
                    Pedido simulado registrado
                  </p>
                  <p className="text-xs text-emerald-700 mt-1">
                    Gracias por probar la tienda Calle 26.
                  </p>
                </div>
              ) : cart.length === 0 ? (
                <p className="text-sm text-zinc-500 py-16 text-center">
                  Aún no has agregado prendas a tu bolsa.
                </p>
              ) : (
                <div className="mt-4 space-y-4 max-h-[65vh] overflow-y-auto pr-1">
                  {cart.map((entry) => (
                    <div
                      key={`${entry.id}-${entry.size}`}
                      className="flex gap-3 items-center border-b border-zinc-100 pb-3"
                    >
                      <img
                        src={entry.image}
                        alt={entry.name}
                        className="w-16 h-16 rounded-xl object-cover bg-zinc-100"
                      />
                      <div className="flex-1">
                        <p className="font-bold text-sm text-zinc-950">
                          {entry.name}
                        </p>
                        <p className="text-xs text-zinc-500">
                          {entry.brand} · Talla {entry.size}
                        </p>
                        <p className="text-sm font-extrabold text-amber-700 mt-0.5">
                          ${(entry.price * entry.qty).toLocaleString("es-CO")}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQty(entry.id, entry.size, -1)}
                          className="w-7 h-7 rounded-lg bg-zinc-100 font-bold hover:bg-zinc-200 cursor-pointer"
                        >
                          -
                        </button>
                        <span className="text-sm font-bold">{entry.qty}</span>
                        <button
                          onClick={() => updateQty(entry.id, entry.size, 1)}
                          className="w-7 h-7 rounded-lg bg-zinc-100 font-bold hover:bg-zinc-200 cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && !orderDone && (
              <div className="pt-4 border-t border-zinc-200">
                <div className="flex justify-between text-base font-black mb-4">
                  <span>Total estimado</span>
                  <span>${totalPrice.toLocaleString("es-CO")}</span>
                </div>
                <button
                  onClick={() => {
                    setCart([]);
                    setOrderDone(true);
                  }}
                  className="w-full bg-zinc-950 hover:bg-amber-500 hover:text-zinc-950 text-white font-bold py-3.5 rounded-xl text-sm uppercase tracking-wider transition cursor-pointer"
                >
                  Finalizar Compra
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <footer className="bg-zinc-950 text-zinc-400 border-t border-zinc-800 py-8 text-center text-xs">
        <p className="font-bold text-white uppercase tracking-wider">
          CALLE 26 · Apparel Store
        </p>
        <p className="mt-1">
          Todos los derechos reservados · Envíos a todo el país
        </p>
      </footer>
    </div>
  );
}
