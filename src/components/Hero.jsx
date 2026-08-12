import Sparkle from "./Sparkle";
import { HeartSticker, RibbonTag } from "./Decorations";
import { useCart } from "../context/CartContext";

function Hero() {
  const { totalItems, setIsOpen } = useCart();

  return (
    <header className="relative overflow-hidden bg-diagonal-pop border-b-4 border-black">
      {/* Masthead estilo revista */}
      <div className="relative z-30 flex items-center justify-between px-4 py-3 sm:px-8 bg-white border-b-4 border-black">
        <span className="-rotate-2 font-display font-semibold text-fuchsia-shoujo text-lg sm:text-2xl tracking-wide">
          ☆ Nail Shop ☆
        </span>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="sticker-sm sticker-press relative flex items-center gap-2 rounded-full! bg-yellow-pop px-4 py-1.5 font-display text-xs sm:text-sm rotate-2"
        >
          💅 Carrito
          {totalItems > 0 && (
            <span className="absolute -top-3 -right-3 flex h-6 w-6 items-center justify-center rounded-full bg-fuchsia-shoujo border-2 border-black text-[11px] font-display text-white">
              {totalItems}
            </span>
          )}
        </button>
      </div>

      <div className="relative px-6 py-20 sm:py-28 text-center">
        {/* Stickers sueltos volando por todos lados */}
        <Sparkle className="absolute left-[6%] top-[12%]" color="#FFF23D" size={38} />
        <Sparkle className="absolute right-[8%] top-[16%] animate-float-slow" color="#FFFFFF" size={24} />
        <Sparkle className="absolute left-[14%] bottom-[12%] animate-float-slow" color="#FFFFFF" size={30} />
        <Sparkle className="absolute right-[14%] bottom-[16%]" color="#FFB6E6" size={34} />
        <Sparkle className="absolute left-[42%] top-[6%] animate-float-slow" color="#FFFFFF" size={20} />
        <HeartSticker className="left-[26%] top-[30%] animate-wiggle" size={28} color="#FFFFFF" />
        <HeartSticker className="right-[26%] bottom-[8%] animate-wiggle" size={22} color="#5CE1F2" />

        <RibbonTag className="left-1/2 -top-2 -translate-x-1/2 sm:left-[30%] sm:translate-x-0 rotate-[-6deg]">
          Vol. 08 ✩ Edición Kawaii
        </RibbonTag>

        <p className="sticker-sm inline-block -rotate-3 bg-white px-4 py-1 font-display text-[11px] sm:text-xs mt-6 mb-3">
          ¡ZETTAI KAWAII NARECHAU!
        </p>

        <h1 className="relative font-display font-semibold text-5xl sm:text-7xl md:text-8xl leading-[0.95] text-white text-stroke text-glow-pink">
          <span className="inline-block rotate-[-2deg]">Nail Art</span>
          <br />
          <span className="inline-block rotate-[2deg] text-yellow-pop">
            Menu ♡
          </span>
        </h1>

        <p className="sticker sticker-press mt-8 max-w-md mx-auto rotate-1 bg-white px-5 py-3 font-body font-bold text-sm sm:text-base">
          Sets de uñas prensadas súper kawaii, directo de nuestro catálogo ✨
          Elegí tu diseño favorito y armá tu pedido en un toque.
        </p>

        <a
          href="#catalogo"
          className="sticker sticker-press sticker-pink mt-10 inline-block -rotate-2 rounded-full! bg-cyan-pop px-8 py-3 font-display text-sm sm:text-base"
        >
          Ver catálogo ⬇
        </a>
      </div>
    </header>
  );
}

export default Hero;
