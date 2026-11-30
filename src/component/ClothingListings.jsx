import { useState } from "react";
import { CLOTHING } from "../data/clothing";

export default function ClothingListings({
  search = "",
  setSearch = () => {},
  selectedCategory = "Todas",
  setSelectedCategory = () => {},
  onAddToCart = () => {},
}) {
  const [selectedBrand, setSelectedBrand] = useState("Todas");
  const [selectedSize, setSelectedSize] = useState("Todas");
  const [sortBy, setSortBy] = useState("featured");
  const [pickedSizes, setPickedSizes] = useState({});
  const [pickedImages, setPickedImages] = useState({});
  const [activeItem, setActiveItem] = useState(null);

  const brands = [
    "Todas",
    "Atelier 26",
    "Calle Sur",
    "Sierra Studio",
    "Brisa & Trama",
    "Casa Tolima",
  ];
  const categories = [
    "Todas",
    "Chaqueta",
    "Camiseta",
    "Pantalón",
    "Buzo",
    "Camisa",
  ];
  const sizes = ["Todas", "XS", "S", "M", "L", "XL"];

  const handlePickSize = (itemId, size) => {
    setPickedSizes((prev) => ({ ...prev, [itemId]: size }));
  };

  const handleChangeImage = (e, itemId, totalImages, nextIndex = null) => {
    e.stopPropagation();
    if (totalImages <= 1) return;

    setPickedImages((prev) => {
      const current = prev[itemId] ?? 0;
      const target =
        nextIndex !== null ? nextIndex : (current + 1) % totalImages;
      return { ...prev, [itemId]: target };
    });
  };

  const normalizedSearch = (search ?? "").toLowerCase().trim();
  const itemList = Array.isArray(CLOTHING) ? CLOTHING : [];

  const filteredItems = itemList
    .filter((item) => {
      const name = (item?.name ?? "").toLowerCase();
      const brand = (item?.brand ?? "").toLowerCase();
      const category = (item?.category ?? "").toLowerCase();

      const matchesText =
        name.includes(normalizedSearch) ||
        brand.includes(normalizedSearch) ||
        category.includes(normalizedSearch);

      const matchesBrand =
        selectedBrand === "Todas" || item?.brand === selectedBrand;

      const matchesCategory =
        selectedCategory === "Todas" || item?.category === selectedCategory;

      const matchesSize =
        selectedSize === "Todas" ||
        (Array.isArray(item?.sizes) && item.sizes.includes(selectedSize));

      return matchesText && matchesBrand && matchesCategory && matchesSize;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return (a?.price ?? 0) - (b?.price ?? 0);
      if (sortBy === "price-desc") return (b?.price ?? 0) - (a?.price ?? 0);
      if (sortBy === "rating") return (b?.rating ?? 0) - (a?.rating ?? 0);
      return 0;
    });

  const resetFilters = () => {
    setSearch("");
    setSelectedBrand("Todas");
    setSelectedCategory("Todas");
    setSelectedSize("Todas");
    setSortBy("featured");
  };

  return (
    <section
      id="catalogo"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-amber-600">
            Catálogo de Ropa
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-zinc-950 tracking-tight">
            Prendas Listas Para Tu Rotación
          </h2>
        </div>
        <p className="text-sm font-semibold text-zinc-500">
          Mostrando{" "}
          <span className="text-zinc-950 font-bold">{filteredItems.length}</span>{" "}
          de {itemList.length} prendas
        </p>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow-sm border border-zinc-200 mb-8 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <input
            type="text"
            value={search ?? ""}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar prenda, línea o estilo (ej. Trucker, Cargo, Buzo)..."
            className="md:col-span-5 border border-zinc-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-950"
          />

          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            className="md:col-span-2 border border-zinc-300 rounded-xl px-3 py-2.5 text-sm bg-white font-medium focus:outline-none focus:ring-2 focus:ring-zinc-950"
          >
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                Línea: {brand}
              </option>
            ))}
          </select>

          <select
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
            className="md:col-span-2 border border-zinc-300 rounded-xl px-3 py-2.5 text-sm bg-white font-medium focus:outline-none focus:ring-2 focus:ring-zinc-950"
          >
            {sizes.map((size) => (
              <option key={size} value={size}>
                Talla: {size}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="md:col-span-3 border border-zinc-300 rounded-xl px-3 py-2.5 text-sm bg-white font-medium focus:outline-none focus:ring-2 focus:ring-zinc-950"
          >
            <option value="featured">Ordenar: Destacados</option>
            <option value="price-asc">Precio: Menor a Mayor</option>
            <option value="price-desc">Precio: Mayor a Menor</option>
            <option value="rating">Mejor Calificados</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-100">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-zinc-950 text-white"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            onClick={resetFilters}
            className="text-xs font-bold text-amber-700 hover:underline cursor-pointer"
          >
            Limpiar filtros
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredItems.map((item) => {
          const availableSizes = Array.isArray(item?.sizes) ? item.sizes : [];
          const colors = Array.isArray(item?.colors) ? item.colors : [];
          const chosenSize = pickedSizes[item.id] ?? availableSizes[0] ?? "M";
          const price = Number(item?.price ?? 0);
          const oldPrice = item?.oldPrice ? Number(item.oldPrice) : null;

          const gallery =
            Array.isArray(item?.images) && item.images.length > 0
              ? item.images
              : [item?.image].filter(Boolean);
          const activeIdx = pickedImages[item.id] ?? 0;
          const currentImg = gallery[activeIdx] ?? item?.image;

          return (
            <article
              key={item.id}
              className="group bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col justify-between"
            >
              <div>
                <div
                  onClick={() => setActiveItem({ ...item, image: currentImg })}
                  className="relative h-64 bg-zinc-100 overflow-hidden cursor-pointer"
                >
                  <img
                    src={currentImg}
                    alt={`${item.name} vista ${activeIdx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />

                  {item.tag && (
                    <span className="absolute top-3 left-3 bg-zinc-950 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full">
                      {item.tag}
                    </span>
                  )}

                  <span className="absolute top-3 right-3 bg-white/90 backdrop-blur text-zinc-950 text-xs font-extrabold px-2.5 py-1 rounded-full">
                    ★ {item.rating ?? "4.8"}
                  </span>

                  {gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={(e) =>
                          handleChangeImage(
                            e,
                            item.id,
                            gallery.length,
                            (activeIdx - 1 + gallery.length) % gallery.length
                          )
                        }
                        aria-label="Foto anterior"
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-950/75 hover:bg-zinc-950 text-white font-bold flex items-center justify-center transition cursor-pointer"
                      >
                        ‹
                      </button>

                      <button
                        type="button"
                        onClick={(e) =>
                          handleChangeImage(e, item.id, gallery.length)
                        }
                        aria-label="Siguiente foto"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-950/75 hover:bg-zinc-950 text-white font-bold flex items-center justify-center transition cursor-pointer"
                      >
                        ›
                      </button>

                      <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1.5 bg-zinc-950/60 px-2.5 py-1 rounded-full">
                        {gallery.map((_, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={(e) =>
                              handleChangeImage(e, item.id, gallery.length, idx)
                            }
                            aria-label={`Ver foto ${idx + 1}`}
                            className={`h-2 rounded-full transition-all cursor-pointer ${
                              idx === activeIdx
                                ? "w-5 bg-white"
                                : "w-2 bg-white/50 hover:bg-white/80"
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
                      {item.brand} · {item.category}
                    </span>
                    <div className="flex gap-1.5">
                      {colors.map((hex) => (
                        <span
                          key={hex}
                          style={{ backgroundColor: hex }}
                          className="w-3.5 h-3.5 rounded-full border border-zinc-300"
                        />
                      ))}
                    </div>
                  </div>

                  <h3
                    onClick={() => setActiveItem({ ...item, image: currentImg })}
                    className="text-xl font-black text-zinc-950 mt-1 cursor-pointer hover:text-amber-700 transition"
                  >
                    {item.name}
                  </h3>

                  <div className="mt-4">
                    <p className="text-xs font-bold text-zinc-500 mb-1.5">
                      Selecciona tu talla:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {availableSizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => handlePickSize(item.id, size)}
                          className={`min-w-9 h-8 px-2 rounded-lg text-xs font-bold border transition cursor-pointer ${
                            chosenSize === size
                              ? "bg-zinc-950 text-white border-zinc-950"
                              : "bg-white text-zinc-700 border-zinc-200 hover:border-zinc-950"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-zinc-100 flex items-center justify-between">
                <div>
                  {oldPrice && (
                    <p className="text-xs text-zinc-400 line-through">
                      ${oldPrice.toLocaleString("es-CO")}
                    </p>
                  )}
                  <p className="text-xl font-black text-zinc-950">
                    ${price.toLocaleString("es-CO")}
                  </p>
                </div>

                <button
                  onClick={() =>
                    onAddToCart({ ...item, image: currentImg }, chosenSize)
                  }
                  className="bg-zinc-950 hover:bg-amber-500 hover:text-zinc-950 text-white font-bold text-xs uppercase tracking-wider px-4 py-3 rounded-xl transition cursor-pointer"
                >
                  + Agregar
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center bg-white border border-zinc-200 rounded-2xl py-14 px-4">
          <p className="text-lg font-extrabold text-zinc-900">
            No encontramos prendas con esos filtros
          </p>
          <p className="text-sm text-zinc-500 mt-1">
            Prueba cambiando la talla, la línea o limpiando la búsqueda.
          </p>
          <button
            onClick={resetFilters}
            className="mt-4 bg-zinc-950 text-white text-xs font-bold uppercase px-5 py-2.5 rounded-full cursor-pointer"
          >
            Mostrar todas las prendas
          </button>
        </div>
      )}

      {activeItem && (
        <div
          onClick={() => setActiveItem(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2"
          >
            <img
              src={activeItem.image}
              alt={activeItem.name}
              className="w-full h-72 md:h-full object-cover"
            />
            <div className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <span className="text-xs font-extrabold uppercase text-amber-700">
                    {activeItem.brand} · {activeItem.category}
                  </span>
                  <button
                    onClick={() => setActiveItem(null)}
                    className="text-zinc-400 hover:text-zinc-950 font-bold text-lg cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
                <h3 className="text-2xl font-black text-zinc-950 mt-1">
                  {activeItem.name}
                </h3>
                <p className="text-sm text-zinc-600 mt-3 leading-relaxed">
                  {activeItem.description}
                </p>
                <p className="text-2xl font-black text-zinc-950 mt-5">
                  ${Number(activeItem.price ?? 0).toLocaleString("es-CO")}
                </p>
              </div>

              <button
                onClick={() => {
                  const defaultSize = Array.isArray(activeItem.sizes)
                    ? activeItem.sizes[0]
                    : "M";
                  const chosen = pickedSizes[activeItem.id] ?? defaultSize;
                  onAddToCart(activeItem, chosen);
                  setActiveItem(null);
                }}
                className="mt-6 w-full bg-zinc-950 hover:bg-amber-500 hover:text-zinc-950 text-white font-bold py-3 rounded-xl text-sm uppercase tracking-wider transition cursor-pointer"
              >
                Agregar talla{" "}
                {pickedSizes[activeItem.id] ??
                  (Array.isArray(activeItem.sizes)
                    ? activeItem.sizes[0]
                    : "M")}{" "}
                a la bolsa
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
