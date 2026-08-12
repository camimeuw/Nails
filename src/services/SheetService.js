import Papa from "papaparse";

/**
 * PASO 1: Pegá acá la URL de tu Google Sheet publicado como CSV.
 * Google Sheets -> Archivo -> Compartir -> Publicar en la web ->
 * elegí la pestaña del catálogo -> formato "Valores separados por comas (.csv)".
 *
 * Ejemplo: "https://docs.google.com/spreadsheets/d/e/2PACX-XXXXXXXX/pub?output=csv"
 */
export const CATALOG_CSV_URL = "";

/**
 * PASO 2 (opcional): URL del Google Apps Script (Web App) para guardar
 * los pedidos en otra pestaña de tu Google Sheet. Ver instrucciones al
 * final de este archivo para crear el script.
 *
 * Ejemplo: "https://script.google.com/macros/s/AKfycbXXXXXXXX/exec"
 */
export const ORDERS_SCRIPT_URL = "";

/**
 * El Google Sheet del catálogo debe tener estas columnas (el nombre de
 * la columna no distingue mayúsculas/minúsculas ni acentos):
 *  - Nombre       -> nombre del set de uñas
 *  - Precio       -> precio numérico
 *  - Descripcion  -> descripción corta
 *  - Imagen       -> URL pública de la imagen de muestra
 *  - Categoria    -> (opcional) ej: "Kawaii", "Glitter", "Francesita"
 */

function normalizeKey(key = "") {
  return key
    .toString()
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, ""); // saca acentos: "Descripción" -> "descripcion"
}

function parsePrice(raw) {
  if (raw === undefined || raw === null) return 0;
  const cleaned = raw
    .toString()
    .replace(/[^\d,.-]/g, "")
    .replace(",", ".");
  const value = parseFloat(cleaned);
  return Number.isNaN(value) ? 0 : value;
}

function rowToProduct(row, index) {
  const normalized = {};
  Object.entries(row).forEach(([key, value]) => {
    normalized[normalizeKey(key)] = value;
  });

  const name =
    normalized.nombre || normalized.name || normalized.producto || "";

  if (!name || !name.trim()) return null;

  return {
    id: normalized.id?.trim() || `${index}-${name}`,
    name: name.trim(),
    price: parsePrice(
      normalized.precio || normalized.price || normalized.valor
    ),
    description: (
      normalized.descripcion ||
      normalized.description ||
      ""
    ).trim(),
    image: (normalized.imagen || normalized.image || normalized.foto || "").trim(),
    category: (normalized.categoria || normalized.category || "").trim(),
  };
}

/**
 * Lee el Google Sheet publicado como CSV y devuelve un array de productos
 * listos para pintar en la grilla de uñas.
 */
export async function fetchCatalog() {
  if (!CATALOG_CSV_URL) {
    console.warn(
      "[SheetService] Falta CATALOG_CSV_URL: pegá la URL de tu Google Sheet en src/services/SheetService.js"
    );
    return [];
  }

  const response = await fetch(CATALOG_CSV_URL, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(
      `No se pudo leer el Google Sheet (status ${response.status})`
    );
  }
  const csvText = await response.text();

  const { data } = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
  });

  return data
    .map((row, index) => rowToProduct(row, index))
    .filter(Boolean);
}

/**
 * Envía el pedido final a un Google Apps Script (Web App) para que lo
 * guarde en otra pestaña ("Pedidos") de tu Google Sheet.
 *
 * Código sugerido para pegar en Extensiones > Apps Script de tu Sheet:
 *
 * function doPost(e) {
 *   const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Pedidos");
 *   const order = JSON.parse(e.postData.contents);
 *   sheet.appendRow([
 *     new Date(),
 *     order.customerName,
 *     order.customerPhone,
 *     order.items.map(i => `${i.name} x${i.quantity}`).join(", "),
 *     order.total,
 *   ]);
 *   return ContentService.createTextOutput(
 *     JSON.stringify({ result: "ok" })
 *   ).setMimeType(ContentService.MimeType.JSON);
 * }
 *
 * Luego: Implementar > Nueva implementación > Aplicación web
 * (acceso: "Cualquier usuario") y copiá esa URL en ORDERS_SCRIPT_URL.
 */
export async function postOrderToSheet(order) {
  if (!ORDERS_SCRIPT_URL) {
    console.warn(
      "[SheetService] Falta ORDERS_SCRIPT_URL: pegá la URL de tu Google Apps Script en src/services/SheetService.js"
    );
    return { result: "skipped" };
  }

  const response = await fetch(ORDERS_SCRIPT_URL, {
    method: "POST",
    mode: "cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(order),
  });

  if (!response.ok) {
    throw new Error(`No se pudo guardar el pedido (status ${response.status})`);
  }

  return response.json();
}

/**
 * Arma el link de WhatsApp con el detalle del pedido ya cargado en el
 * mensaje, listo para que la clienta lo mande con un click.
 */
export function buildWhatsAppOrderLink(phoneNumber, order) {
  const lines = [
    "¡Hola! Quiero hacer un pedido de uñas 💅✨",
    "",
    ...order.items.map(
      (item) =>
        `• ${item.name} x${item.quantity} — $${(item.price * item.quantity).toFixed(2)}`
    ),
    "",
    `Total: $${order.total.toFixed(2)}`,
  ];

  if (order.customerName) {
    lines.push("", `Nombre: ${order.customerName}`);
  }

  const message = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${phoneNumber}?text=${message}`;
}
