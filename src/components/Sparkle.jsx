function Sparkle({
  className = "",
  color = "#FFF23D",
  size = 28,
  animation = "animate-sparkle-spin",
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={`pointer-events-none drop-shadow-[2px_2px_0_rgba(58,16,48,0.35)] ${animation} ${className}`}
      aria-hidden="true"
    >
      <path
        d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"
        fill={color}
      />
    </svg>
  );
}

export default Sparkle;
