export default function SizeGuide() {
  const rows = [
    { size: "XS", chest: "86 - 91 cm", waist: "71 - 76 cm", fit: "Ajustado / Slim" },
    { size: "S", chest: "92 - 97 cm", waist: "77 - 81 cm", fit: "Regular" },
    { size: "M", chest: "98 - 103 cm", waist: "82 - 87 cm", fit: "Estándar / Boxy" },
    { size: "L", chest: "104 - 110 cm", waist: "88 - 94 cm", fit: "Relajado" },
    { size: "XL", chest: "111 - 118 cm", waist: "95 - 102 cm", fit: "Amplio" },
  ];

  return (
    <section
      id="guia-tallas"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"
    >
      <div className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="mb-6">
          <p className="text-xs font-extrabold uppercase tracking-widest text-amber-700">
            Guía de Referencia
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 mt-1">
            Tallas y Cuidado de Prendas
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-zinc-200 text-xs uppercase text-zinc-500">
                <th className="py-3 pr-4">Talla</th>
                <th className="py-3 px-4">Pecho</th>
                <th className="py-3 px-4">Cintura</th>
                <th className="py-3 pl-4">Caída</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {rows.map((r) => (
                <tr key={r.size}>
                  <td className="py-3 pr-4 font-black text-zinc-950">{r.size}</td>
                  <td className="py-3 px-4 text-zinc-700">{r.chest}</td>
                  <td className="py-3 px-4 text-zinc-700">{r.waist}</td>
                  <td className="py-3 pl-4 text-zinc-600">{r.fit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-xs text-zinc-500">
          Consejo de cuidado: lava las prendas oscuras y de denim del revés con
          agua fría y evita secadora de alta temperatura para conservar el color
          y la forma.
        </p>
      </div>
    </section>
  );
}
