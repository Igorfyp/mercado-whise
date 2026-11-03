import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Prose } from "@/components/site/PageShell";

export const Route = createFileRoute("/conta")({
  head: () => ({ meta: [{ title: "Minha conta | WHISE" }, { name: "description", content: "Em breve você poderá entrar na sua conta para acompanhar seus pedidos." }, { property: "og:title", content: "Minha conta | WHISE" }, { property: "og:description", content: "Em breve você poderá entrar na sua conta para acompanhar seus pedidos." }] }),
  component: () => (
    <PageShell title="Minha conta">
      <Prose><p>Em breve você poderá entrar na sua conta para acompanhar seus pedidos.</p></Prose>
    </PageShell>
  ),
});
