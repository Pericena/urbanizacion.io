"use client";

import { useEffect, useRef, type ComponentProps } from "react";

/** Diálogo nativo: atrapa el foco, cierra con Escape y devuelve el foco al cerrar. */
export function Modal({ open, onClose, label, children, ...props }: { open: boolean; onClose: () => void; label: string } & ComponentProps<"dialog">) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  return (
    <dialog ref={ref} onClose={onClose} aria-label={label} className="m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white" {...props}>
      {children}
    </dialog>
  );
}
