"use client";

import { useMemo, useState } from "react";

export type Producto = {
  id: string;
  descripcion: string;
  precio: number;
};

function ordenarPorDescripcion(a: Producto, b: Producto): number {
  return a.descripcion.localeCompare(b.descripcion, "es", {
    sensitivity: "base",
  });
}

export default function Home() {
  const [descripcion, setDescripcion] = useState("");
  const [precioStr, setPrecioStr] = useState("");
  const [productos, setProductos] = useState<Producto[]>([]);

  const productosOrdenados = useMemo(
    () => [...productos].sort(ordenarPorDescripcion),
    [productos]
  );

  function agregarProducto(e: React.FormEvent) {
    e.preventDefault();
    const precio = Number.parseFloat(precioStr.replace(",", "."));
    const desc = descripcion.trim();
    if (!desc || Number.isNaN(precio) || precio < 0) return;

    setProductos((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        descripcion: desc,
        precio,
      },
    ]);
    setDescripcion("");
    setPrecioStr("");
  }

  return (
    <>
      <header className="relative overflow-hidden border-b border-white/10">
        <div
          className="absolute inset-0 bg-gradient-to-r from-blue-600/90 via-indigo-600/80 to-purple-600/90 blur-xl opacity-70"
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 via-violet-500/25 to-purple-600/30" />
        <div className="relative px-6 py-4 text-center">
          <p className="text-sm font-medium tracking-wide text-white drop-shadow-md sm:text-base">
            Evelin Guadalupe Rojas Armienta 6cpgm
          </p>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-8 md:flex-row md:px-6">
        <section className="flex-1 rounded-2xl border border-white/10 bg-slate-900/50 p-6 shadow-xl backdrop-blur-sm">
          <h2 className="mb-4 text-lg font-semibold text-white">
            Alta de producto
          </h2>
          <form onSubmit={agregarProducto} className="flex flex-col gap-4">
            <div>
              <label
                htmlFor="descripcion"
                className="mb-1 block text-sm text-slate-300"
              >
                Detalle o descripción
              </label>
              <textarea
                id="descripcion"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                rows={3}
                className="w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                placeholder="Describe el producto"
                required
              />
            </div>
            <div>
              <label
                htmlFor="precio"
                className="mb-1 block text-sm text-slate-300"
              >
                Valor o precio
              </label>
              <input
                id="precio"
                type="text"
                inputMode="decimal"
                value={precioStr}
                onChange={(e) => setPrecioStr(e.target.value)}
                className="w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                placeholder="0.00"
                required
              />
            </div>
            <button
              type="submit"
              className="relative overflow-hidden rounded-xl px-4 py-3 font-semibold text-white shadow-lg transition hover:opacity-95 active:scale-[0.99]"
            >
              <span
                className="absolute inset-0 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 opacity-95 blur-[2px]"
                aria-hidden
              />
              <span className="absolute inset-0 bg-gradient-to-r from-blue-600/80 via-violet-600/80 to-purple-600/80" />
              <span className="relative">Agregar producto</span>
            </button>
          </form>
        </section>

        <section className="flex-1 rounded-2xl border border-white/10 bg-slate-900/50 p-6 shadow-xl backdrop-blur-sm">
          <h2 className="mb-4 text-lg font-semibold text-white">
            Productos dados de alta
          </h2>
          {productosOrdenados.length === 0 ? (
            <p className="rounded-lg border border-dashed border-slate-600 bg-slate-900/80 px-4 py-8 text-center text-slate-400">
              No hay productos
            </p>
          ) : (
            <ul className="space-y-3">
              {productosOrdenados.map((p) => (
                <li
                  key={p.id}
                  className="rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-3"
                >
                  <p className="font-medium text-white">{p.descripcion}</p>
                  <p className="mt-1 text-sm text-slate-400">
                    {new Intl.NumberFormat("es-MX", {
                      style: "currency",
                      currency: "MXN",
                    }).format(p.precio)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </>
  );
}
