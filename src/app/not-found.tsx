import { EmptyState, PrimaryButton, Section } from "@/components/ui";

export default function NotFound() {
  return (
    <Section>
      <EmptyState icon="bx-compass" title="Página no encontrada" text="El enlace no existe o el contenido ya no está publicado.">
        <PrimaryButton href="/">Volver al inicio</PrimaryButton>
      </EmptyState>
    </Section>
  );
}
