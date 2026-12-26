// GitHub Pages no optimiza imágenes: scripts/deploy.mjs crea copias reducidas de las fotos
// (nombre-480.webp y nombre-828.webp) y aquí se elige la que corresponde al ancho pedido.
export default function loader({ src, width }: { src: string; width: number }) {
  const size = [480, 828].find((s) => width <= s);
  const file = size && src.startsWith("/images/gallery/") ? src.replace(/\.webp$/, `-${size}.webp`) : src;
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${file}?w=${width}`;
}
