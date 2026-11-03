import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Prose } from "@/components/site/PageShell";

export const Route = createFileRoute("/ajuda")({
  head: () => ({ meta: [{ title: "Ajuda, trocas e entregas | WHISE" }, { name: "description", content: "Enviamos em até 24h úteis com rastreio. Prazo de 3 a 7 dias úteis. Frete grátis acima de R$99. Troca ou devolução em até 7 dias após o recebimento e garantia de 90 dias." }, { property: "og:title", content: "Ajuda, trocas e entregas | WHISE" }, { property: "og:description", content: "Enviamos em até 24h úteis com rastreio. Prazo de 3 a 7 dias úteis. Frete grátis acima de R$99. Troca ou devolução em até 7 dias após o recebimento e garantia de 90 dias." }] }),
  component: () => (
    <PageShell title="Ajuda, trocas e entregas">
      <Prose><p>Enviamos em até 24h úteis com rastreio. Prazo de 3 a 7 dias úteis. Frete grátis acima de R$99. Troca ou devolução em até 7 dias após o recebimento e garantia de 90 dias.</p></Prose>
    </PageShell>
  ),
});
