export default function Homecard({ onSelectCategory = () => {} }) {
  const collections = [
    {
      title: "Chaquetas & Capas",
      subtitle: "Denim, bomber y cortavientos con estructura y carácter",
      category: "Chaqueta",
      bg: "bg-zinc-900 text-white border border-zinc-800",
      btn: "bg-amber-500 text-zinc-950 hover:bg-amber-400",
    },
    {
      title: "Camisetas & Buzos",
      subtitle: "Algodón de alto gramaje y felpa suave para todo el año",
      category: "Camiseta",
      bg: "bg-zinc-100 text-zinc-950 border border-zinc-200",
      btn: "bg-zinc-950 text-white hover:bg-zinc-800",
    },
    {
      title: "Pantalones & Bottoms",
      subtitle: "Cargos, wide leg y bermudas con ajuste cómodo",
      category: "Pantalón",
      bg: "bg-emerald-950 text-white border border-emerald-800",
      btn: "bg-emerald-400 text-zinc-950 hover:bg-emerald-300",
    },
  ];

  const handleChoose = (category) => {
    onSelectCategory(category);
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="destacados"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {collections.map((item) => (
          <div
            key={item.title}
            className={`${item.bg} rounded-2xl p-7 shadow-sm flex flex-col justify-between transition hover:-translate-y-1`}
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-widest opacity-75">
                Selección
              </span>
              <h2 className="text-2xl font-black mt-1">{item.title}</h2>
              <p className="mt-2 text-sm opacity-85">{item.subtitle}</p>
            </div>

            <button
              onClick={() => handleChoose(item.category)}
              className={`mt-6 self-start px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition cursor-pointer ${item.btn}`}
            >
              Ver {item.category}s →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
