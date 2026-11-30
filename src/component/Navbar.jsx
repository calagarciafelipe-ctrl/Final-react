export default function Navbar({ cartCount = 0, onOpenCart = () => {} }) {
  return (
    <header className="sticky top-0 z-40 bg-zinc-950/95 backdrop-blur border-b border-zinc-800 text-white">
      <div className="bg-amber-500 text-zinc-950 text-xs font-extrabold tracking-widest uppercase text-center py-1.5 px-4">
        Envío gratis en Colombia por compras mayores a $250.000 · Cambios de talla fáciles
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="bg-amber-500 text-zinc-950 font-black italic px-2.5 py-1 rounded text-lg tracking-tighter group-hover:bg-emerald-400 transition">
            C26
          </span>
          <span className="text-xl font-black tracking-tight uppercase">
            CALLE<span className="text-amber-400">26</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-zinc-300">
          <a href="#top" className="hover:text-white transition">
            Inicio
          </a>
          <a href="#catalogo" className="hover:text-white transition">
            Catálogo
          </a>
          <a href="#destacados" className="hover:text-white transition">
            Colecciones
          </a>
          <a href="#outfit-builder" className="hover:text-white transition">
            Arma tu Outfit
          </a>
          <a href="#guia-tallas" className="hover:text-white transition">
            Guía de Tallas
          </a>
        </nav>

        <button
          onClick={onOpenCart}
          className="relative flex items-center gap-2 bg-white text-zinc-950 hover:bg-amber-400 font-bold text-sm px-4 py-2 rounded-full transition cursor-pointer"
        >
          <span>Bolsa</span>
          <span className="bg-zinc-950 text-white text-xs font-extrabold px-2 py-0.5 rounded-full">
            {cartCount}
          </span>
        </button>
      </div>
    </header>
  );
}
