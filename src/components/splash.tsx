import Image from "next/image";

// Bienvenida breve, una vez por visita. La oculta el CSS, así que nunca bloquea la página.
export const splashScript = `try{if(sessionStorage.getItem("bienvenida"))document.documentElement.dataset.seen="1";else sessionStorage.setItem("bienvenida","1")}catch(e){}`;

export function Splash({ logo, name, tagline }: { logo: string; name: string; tagline: string }) {
  return (
    <div className="splash" aria-hidden>
      <Image src={logo} alt="" width={160} height={160} unoptimized={!process.env.NEXT_PUBLIC_BASE_PATH} />
      <p className="text-sm text-muted">Bienvenido a</p>
      <p className="font-display text-3xl font-semibold">{name}</p>
      <p className="text-muted">{tagline}</p>
      <span className="splash-bar" />
    </div>
  );
}
