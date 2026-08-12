import { CartProvider } from "./context/CartContext";
import Hero from "./components/Hero";
import NailGrid from "./components/NailGrid";
import Cart from "./components/Cart";

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-halftone-soft">
        <Hero />
        <NailGrid />

        <footer className="bg-diagonal-pop border-t-4 border-black px-6 py-10 text-center">
          <p className="sticker-sm inline-block rotate-1 bg-white font-display text-fuchsia-deep text-sm px-4 py-2">
            ✩ Hecho con mucho ♡ para las nail addicts ✩
          </p>
        </footer>

        <Cart />
      </div>
    </CartProvider>
  );
}

export default App;
