import { useEffect, useState } from "react";
import { fetchCatalog, CATALOG_CSV_URL } from "../services/SheetService";
import ProductCard from "./ProductCard";
import Sparkle from "./Sparkle";
import { HeartSticker } from "./Decorations";

function NailGrid() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error | empty-config

  useEffect(() => {
    if (!CATALOG_CSV_URL) {
      setStatus("empty-config");
      return;
    }

    let cancelled = false;

    fetchCatalog()
      .then((data) => {
        if (cancelled) return;
        setProducts(data);
        setStatus("ready");
      })
      .catch((error) => {
        console.error("[NailGrid] Error al leer el catálogo:", error);
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      id="catalogo"
      className="relative overflow-hidden bg-notebook-grid px-4 py-16 sm:px-8"
    >
      <Sparkle className="absolute left-[4%] top-[6%] hidden sm:block" color="#FF1E9C" size={26} />
      <Sparkle className="absolute right-[5%] top-[10%] animate-float-slow hidden sm:block" color="#5CE1F2" size={22} />
      <HeartSticker className="right-[4%] bottom-[8%] animate-wiggle hidden sm:block" size={26} color="#FFB6E6" />

      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex justify-center">
          <span className="sticker sticker-pink -rotate-2 inline-block bg-fuchsia-shoujo px-6 py-2 font-display font-medium text-white text-xl sm:text-2xl text-stroke-sm">
            ♡ Nail Art Menu ♡
          </span>
        </div>

        {status === "loading" && (
          <p className="text-center font-display text-fuchsia-deep animate-pulse">
            Cargando diseños... 💅
          </p>
        )}

        {status === "empty-config" && (
          <div className="sticker sticker-press mx-auto max-w-lg rotate-1 bg-yellow-soft px-6 py-8 text-center">
            <p className="font-display text-sm text-ink mb-2">
              ¡Casi listo! ⚙️
            </p>
            <p className="text-sm font-body font-semibold">
              Falta conectar el catálogo: pegá la URL de tu Google Sheet
              publicado como CSV en{" "}
              <code className="rounded bg-white px-1 border-2 border-black">
                CATALOG_CSV_URL
              </code>{" "}
              dentro de{" "}
              <code className="rounded bg-white px-1 border-2 border-black">
                src/services/SheetService.js
              </code>
              .
            </p>
          </div>
        )}

        {status === "error" && (
          <p className="text-center font-display text-sm text-fuchsia-deep">
            No pudimos cargar el catálogo 😿 Revisá que el Google Sheet esté
            publicado como CSV.
          </p>
        )}

        {status === "ready" && products.length === 0 && (
          <p className="text-center font-display text-sm text-fuchsia-deep">
            Todavía no hay diseños cargados en el catálogo.
          </p>
        )}

        {status === "ready" && products.length > 0 && (
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default NailGrid;
