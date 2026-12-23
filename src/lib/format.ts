import type { Lot, LotStatus } from "./schemas";

export const statusLabel: Record<LotStatus, string> = { available: "Disponible", reserved: "Reservado", sold: "Vendido", unpublished: "No publicado" };
export const formatArea = (m2: number) => `${m2.toLocaleString("es-BO")} m²`;
export const formatDimensions = (d: Lot["dimensions"]) => (d ? `${d.frontM} × ${d.depthM} m` : "Por confirmar");
export const formatPrice = (p: Lot["price"]) => (p ? new Intl.NumberFormat("es-BO", { style: "currency", currency: p.currency, maximumFractionDigits: 0 }).format(p.amount) : "Consultar");
export const whatsappUrl = (number: string, message: string) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
