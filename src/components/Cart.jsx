import { useState } from "react";
import { useCart } from "../context/CartContext";
import { buildWhatsAppOrderLink, postOrderToSheet } from "../services/SheetService";

// Número de WhatsApp de la tienda, en formato internacional sin "+" ni espacios.
// Ejemplo Argentina: "5491122334455"
const WHATSAPP_PHONE_NUMBER = "";

function CartFloatingButton() {
  const { totalItems, setIsOpen } = useCart();

  if (totalItems === 0) return null;

  return (
    <button
      type="button"
      onClick={() => setIsOpen(true)}
      className="sticker sticker-press fixed bottom-5 right-5 z-40 flex rotate-3 items-center gap-2 bg-fuchsia-shoujo px-5 py-3 font-display text-white animate-wiggle"
    >
      <span className="text-xl">🛍️</span>
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-yellow-pop border-2 border-black text-black text-xs">
        {totalItems}
      </span>
    </button>
  );
}

function CartModal() {
  const {
    items,
    isOpen,
    setIsOpen,
    total,
    removeItem,
    updateQuantity,
    clearCart,
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [saving, setSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");

  if (!isOpen) return null;

  const order = {
    customerName,
    items,
    total,
    createdAt: new Date().toISOString(),
  };

  async function handleSaveOrder() {
    setSaving(true);
    setSavedMessage("");
    try {
      await postOrderToSheet(order);
      setSavedMessage("¡Pedido guardado! 💌");
    } catch (error) {
      console.error("[Cart] Error al guardar el pedido:", error);
      setSavedMessage("No se pudo guardar el pedido 😿");
    } finally {
      setSaving(false);
    }
  }

  const whatsappHref = WHATSAPP_PHONE_NUMBER
    ? buildWhatsAppOrderLink(WHATSAPP_PHONE_NUMBER, order)
    : null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm p-0 sm:items-center sm:p-4">
      <div className="animate-pop-in relative w-full max-w-md rounded-t-3xl sm:rounded-3xl border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] max-h-[85vh] flex flex-col">
        <div className="flex items-center justify-between rounded-t-[1.4rem] border-b-4 border-black bg-pink-candy px-5 py-4">
          <h2 className="-rotate-1 font-display font-medium text-lg text-fuchsia-deep">
            Tu carrito ♡
          </h2>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="sticker-sm sticker-press flex h-8 w-8 items-center justify-center rotate-3 bg-white font-display"
            aria-label="Cerrar carrito"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <p className="text-center font-body font-semibold text-sm py-8">
              Todavía no agregaste ningún set de uñas 💅
            </p>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="sticker-sm flex items-center gap-3 bg-pink-pastel p-2"
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-14 w-14 rounded-xl border-2 border-black object-cover"
                    />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-black bg-white text-xl">
                      💅
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <p className="truncate font-display text-xs text-fuchsia-deep">
                      {item.name}
                    </p>
                    <p className="text-xs font-body font-semibold">
                      ${item.price.toFixed(2)} c/u
                    </p>

                    <div className="mt-1 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-white border-2 border-black text-xs font-display"
                        aria-label="Restar"
                      >
                        −
                      </button>
                      <span className="min-w-[1.2rem] text-center text-sm font-display">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-white border-2 border-black text-xs font-display"
                        aria-label="Sumar"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="self-start text-xs font-display text-fuchsia-deep underline"
                  >
                    Quitar
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t-4 border-black bg-yellow-soft px-5 py-4 rounded-b-[1.4rem]">
            <label className="block text-xs font-display text-ink mb-1">
              Tu nombre
            </label>
            <input
              type="text"
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
              placeholder="¿Cómo te llamás?"
              className="sticker-sm mb-3 w-full bg-white px-4 py-2 text-sm font-body outline-none focus:ring-2 focus:ring-fuchsia-shoujo"
            />

            <div className="mb-3 flex items-center justify-between font-display text-sm">
              <span>Total</span>
              <span className="-rotate-2 rounded-full bg-cyan-pop border-2 border-black px-3 py-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                ${total.toFixed(2)}
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sticker-sm sticker-press w-full bg-[#25D366] px-4 py-2.5 text-center font-display text-sm text-white"
                >
                  Pedir por WhatsApp 💬
                </a>
              ) : (
                <p className="text-center text-[11px] font-body text-ink/70">
                  Configurá WHATSAPP_PHONE_NUMBER en Cart.jsx para habilitar el
                  pedido por WhatsApp.
                </p>
              )}

              <button
                type="button"
                onClick={handleSaveOrder}
                disabled={saving}
                className="sticker-sm sticker-press w-full bg-fuchsia-shoujo px-4 py-2.5 font-display text-sm text-white disabled:opacity-60"
              >
                {saving ? "Guardando..." : "Guardar pedido en la planilla 📋"}
              </button>

              {savedMessage && (
                <p className="text-center text-xs font-display">
                  {savedMessage}
                </p>
              )}

              <button
                type="button"
                onClick={clearCart}
                className="w-full text-center text-xs font-body font-semibold underline text-ink/70"
              >
                Vaciar carrito
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Cart() {
  return (
    <>
      <CartFloatingButton />
      <CartModal />
    </>
  );
}

export default Cart;
