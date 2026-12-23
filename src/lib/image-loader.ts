// GitHub Pages no optimiza imágenes: solo hay que anteponer la subcarpeta del sitio.
export default function loader({ src, width }: { src: string; width: number }) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}?w=${width}`;
}
