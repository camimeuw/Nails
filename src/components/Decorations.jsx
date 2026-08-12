// Stickers decorativos que se "pisan" con los bordes de las tarjetas y
// secciones, para lograr el caos organizado de una tapa de revista shoujo.

export function NewBadge({ className = "", label = "¡Nuevo!" }) {
  return (
    <span
      className={`pointer-events-none absolute z-20 -rotate-12 rounded-full bg-yellow-pop border-[3px] border-black px-3 py-1 font-display text-[11px] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${className}`}
    >
      {label}
    </span>
  );
}

export function HeartSticker({ className = "", size = 26, color = "#FF1E9C" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={`pointer-events-none absolute z-20 drop-shadow-[2px_2px_0_rgba(0,0,0,0.6)] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M12 21s-7.5-4.6-10-9.3C.4 8.1 2 4.5 5.6 4c2-.3 3.8.6 4.9 2.3C11.6 4.6 13.4 3.7 15.4 4c3.6.5 5.2 4.1 3.6 7.7C16.5 16.4 12 21 12 21Z"
        fill={color}
        stroke="black"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export function RibbonTag({ className = "", children }) {
  return (
    <span
      className={`pointer-events-none absolute z-20 rotate-3 rounded-full bg-cyan-pop border-[3px] border-black px-3 py-1 font-display text-[11px] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${className}`}
    >
      {children}
    </span>
  );
}
