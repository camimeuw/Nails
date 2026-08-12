import { useCart } from "../context/CartContext";
import { NewBadge, HeartSticker } from "./Decorations";

const CARD_ROTATIONS = ["-rotate-2", "rotate-2", "-rotate-3", "rotate-1", "rotate-3", "-rotate-1"];

function ProductCard({ product, index }) {
  const { addItem } = useCart();
  const rotation = CARD_ROTATIONS[index % CARD_ROTATIONS.length];
  const isNew = index % 5 === 0;

  return (
    <div
      className={`sticker sticker-press group relative flex flex-col bg-white ${rotation} hover:rotate-0 hover:scale-[1.03]`}
    >
      {isNew && <NewBadge className="-left-3 -top-3" />}
      <HeartSticker
        className="-right-2 -top-2 rotate-12 animate-wiggle"
        size={22}
        color="#5CE1F2"
      />

      <div className="relative m-3 mb-0 aspect-square overflow-hidden rounded-2xl border-[3px] border-black bg-pink-pastel">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-4xl">
            💅
          </div>
        )}
        {product.category && (
          <span className="absolute left-2 top-2 -rotate-6 rounded-full bg-yellow-pop border-2 border-black px-2 py-0.5 text-[10px] font-display shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            {product.category}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-display font-medium text-base leading-snug text-fuchsia-deep">
          {product.name}
        </h3>
        {product.description && (
          <p className="flex-1 text-sm font-body font-semibold text-ink/80">
            {product.description}
          </p>
        )}

        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="-rotate-2 rounded-full bg-cyan-pop border-2 border-black px-3 py-1 font-display text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            ${product.price.toFixed(2)}
          </span>
          <button
            type="button"
            onClick={() => addItem(product)}
            className="sticker-sm sticker-press rotate-1 bg-fuchsia-shoujo px-4 py-1.5 font-display text-xs text-white"
          >
            + Agregar
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
