import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Prose } from "@/components/site/PageShell";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Pagamento | WHISE" }, { name: "description", content: "Página de pagamento." }, { property: "og:title", content: "Pagamento | WHISE" }, { property: "og:description", content: "Página de pagamento." }] }),
  component: () => (
    <PageShell title="Pagamento">
      <Prose><p>Página de pagamento.</p></Prose>
    </PageShell>
  ),
});
