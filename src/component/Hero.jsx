export default function Hero({ onQuickSearch = () => {} }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-zinc-950 text-white border-b border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="inline-block bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
            Colección Otoño / Urbano · Edición Limitada
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight leading-none">
            Viste Tu Ritmo. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-emerald-400">
              Sin Complicaciones.
            </span>
          </h1>
          <p className="mt-5 text-zinc-400 text-lg max-w-xl">
            Prendas diseñadas para moverse contigo: denim resistente, algodón de
            alto gramaje, camisas frescas y siluetas versátiles para el día a día.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#catalogo"
              className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold px-7 py-3.5 rounded-full text-sm uppercase tracking-wider transition shadow-lg shadow-amber-500/20"
            >
              Explorar Ropa
            </a>
            <button
              onClick={() => {
                onQuickSearch("Chaqueta");
                document
                  .getElementById("catalogo")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-semibold px-6 py-3.5 rounded-full text-sm transition cursor-pointer"
            >
              Ver Chaquetas
            </button>
          </div>

          <div className="mt-10 pt-8 border-t border-zinc-800 grid grid-cols-3 gap-4 max-w-md">
            <div>
              <p className="text-2xl font-black text-white">280g</p>
              <p className="text-xs text-zinc-400 uppercase">Algodón pesado</p>
            </div>
            <div>
              <p className="text-2xl font-black text-emerald-400">48h</p>
              <p className="text-xs text-zinc-400 uppercase">Envío nacional</p>
            </div>
            <div>
              <p className="text-2xl font-black text-amber-400">4.9★</p>
              <p className="text-xs text-zinc-400 uppercase">Valoración</p>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="absolute -inset-4 bg-gradient-to-tr from-amber-500/25 via-emerald-500/10 to-transparent blur-3xl rounded-full" />
          <div className="relative bg-zinc-900/90 border border-zinc-800 p-4 rounded-3xl shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=1000&q=80"
              alt="Chaqueta Trucker Raw Indigo"
              className="w-full max-w-md h-80 object-cover rounded-2xl"
            />
            <div className="mt-4 flex items-center justify-between px-2">
              <div>
                <p className="text-xs text-emerald-400 font-bold uppercase">
                  Esencial de temporada
                </p>
                <p className="text-lg font-extrabold text-white">
                  Chaqueta Trucker Raw Indigo
                </p>
              </div>
              <span className="bg-amber-400 text-zinc-950 font-black px-3 py-1 rounded-full text-sm">
                $289.000
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
