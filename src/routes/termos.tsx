import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Prose } from "@/components/site/PageShell";

export const Route = createFileRoute("/termos")({
  head: () => ({ meta: [{ title: "Termos de uso | WHISE" }, { name: "description", content: "Ao comprar na WHISE você concorda com nossas condições de venda, prazos de entrega, política de trocas e garantia descritas nesta loja." }, { property: "og:title", content: "Termos de uso | WHISE" }, { property: "og:description", content: "Ao comprar na WHISE você concorda com nossas condições de venda, prazos de entrega, política de trocas e garantia descritas nesta loja." }] }),
  component: () => (
    <PageShell title="Termos de uso">
      <Prose><p>Ao comprar na WHISE você concorda com nossas condições de venda, prazos de entrega, política de trocas e garantia descritas nesta loja.</p></Prose>
    </PageShell>
  ),
});
