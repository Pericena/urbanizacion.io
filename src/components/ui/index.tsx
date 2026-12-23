// Sistema de diseño: piezas reutilizables sin estado (Server Components).
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

export function Section({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={cx("py-14 sm:py-20", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionTitle({ title, intro, action }: { title: string; intro?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
        {intro && <p className="mt-3 text-muted">{intro}</p>}
      </div>
      {action}
    </div>
  );
}

const button = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-bold transition-colors";
type ButtonProps = ComponentProps<typeof Link>;

export function PrimaryButton({ className, ...props }: ButtonProps) {
  return <Link className={cx(button, "bg-accent text-ink hover:bg-[#ffa63a]", className)} {...props} />;
}
export function SecondaryButton({ className, ...props }: ButtonProps) {
  return <Link className={cx(button, "border border-brand bg-white text-brand hover:bg-brand hover:text-white", className)} {...props} />;
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("rounded-3xl border border-line bg-white p-6", className)}>{children}</div>;
}

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "available" | "reserved" | "sold" }) {
  const tones = { neutral: "bg-canvas text-ink border-line", available: "bg-brand text-white border-brand", reserved: "bg-accent text-ink border-accent", sold: "bg-earth text-white border-earth" };
  return <span className={cx("inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold", tones[tone])}>{children}</span>;
}

const field = "min-h-12 w-full rounded-2xl border border-line bg-white px-4 text-ink";
export function Input({ label, ...props }: ComponentProps<"input"> & { label: string }) {
  return (
    <label className="block text-sm font-bold">
      {label}
      <input className={cx(field, "mt-1 font-normal")} {...props} />
    </label>
  );
}
export function Select({ label, children, ...props }: ComponentProps<"select"> & { label: string }) {
  return (
    <label className="block text-sm font-bold">
      {label}
      <select className={cx(field, "mt-1 font-normal")} {...props}>{children}</select>
    </label>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Ruta de navegación" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1">
        <li><Link href="/" className="hover:underline">Inicio</Link></li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-1">
            <i className="bx bx-chevron-right" aria-hidden />
            {item.href ? <Link href={item.href} className="hover:underline">{item.label}</Link> : <span aria-current="page" className="font-bold text-ink">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function EmptyState({ icon, title, text, children }: { icon: string; title: string; text: string; children?: ReactNode }) {
  return (
    <div className="rounded-3xl border border-dashed border-brand-soft bg-white px-6 py-12 text-center">
      <i className={cx("bx text-4xl text-brand", icon)} aria-hidden />
      <h3 className="mt-3 text-2xl font-semibold">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-muted">{text}</p>
      {children && <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  );
}

export function LoadingState() {
  return (
    <div role="status" className="flex min-h-[50vh] items-center justify-center gap-3 text-muted">
      <i className="bx bx-loader-alt bx-spin text-2xl" aria-hidden />
      Cargando…
    </div>
  );
}
