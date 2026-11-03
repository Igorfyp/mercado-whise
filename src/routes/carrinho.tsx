import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Prose } from "@/components/site/PageShell";

export const Route = createFileRoute("/carrinho")({
  head: () => ({ meta: [{ title: "Carrinho | WHISE" }, { name: "description", content: "Seu carrinho." }, { property: "og:title", content: "Carrinho | WHISE" }, { property: "og:description", content: "Seu carrinho." }] }),
  component: () => (
    <PageShell title="Carrinho">
      <Prose><p>Seu carrinho.</p></Prose>
    </PageShell>
  ),
});
