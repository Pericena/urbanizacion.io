"use client";

import { useState } from "react";
import { whatsappUrl } from "@/lib/format";
import { Input } from "./ui";

const action = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 font-bold text-ink";

export function VisitForm({ whatsapp, siteName }: { whatsapp: string | null; siteName: string }) {
  const [data, setData] = useState({ name: "", date: "", note: "" });
  const [status, setStatus] = useState("");
  const set = (key: keyof typeof data) => (e: { target: { value: string } }) => { setData({ ...data, [key]: e.target.value }); setStatus(""); };

  async function submit(e: { preventDefault: () => void }) {
    e.preventDefault();
    const date = data.date ? data.date.split("-").reverse().join("/") : "a coordinar";
    const message = `Hola, soy ${data.name.trim()}. Quiero visitar ${siteName}. Fecha preferida: ${date}.${data.note.trim() ? ` ${data.note.trim()}` : ""}`;
    if (whatsapp) return void window.open(whatsappUrl(whatsapp, message), "_blank", "noopener,noreferrer");
    try {
      await navigator.clipboard.writeText(message);
      setStatus("Mensaje copiado. Péguelo en un correo o mensaje a nuestras redes (ver Contacto).");
    } catch {
      setStatus(message);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-4 rounded-3xl border border-line bg-white p-6 sm:grid-cols-2">
      <Input label="Su nombre" required autoComplete="name" value={data.name} onChange={set("name")} />
      <Input label="Fecha preferida" type="date" value={data.date} onChange={set("date")} />
      <div className="sm:col-span-2"><Input label="Comentario (opcional)" value={data.note} onChange={set("note")} /></div>
      <div className="sm:col-span-2">
        <button type="submit" className={action}>
          <i className={`bx ${whatsapp ? "bxl-whatsapp" : "bx-copy"} text-xl`} aria-hidden />
          {whatsapp ? "Enviar por WhatsApp" : "Copiar mensaje"}
        </button>
        <p role="status" className="mt-3 text-sm">{status}</p>
      </div>
    </form>
  );
}
