import { createFileRoute } from "@tanstack/react-router";
import { discount, products } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { PageShell } from "@/components/site/PageShell";

export const Route = createFileRoute("/ofertas")({
  head: () => ({
    meta: [
      { title: "Ofertas do dia | WHISE" },
      { name: "description", content: "Descontos de até 50% em eletrônicos, acessórios, casa e beleza. Ofertas por tempo limitado." },
      { property: "og:title", content: "Ofertas do dia | WHISE" },
      { property: "og:description", content: "Descontos de até 50% por tempo limitado." },
    ],
  }),
  component: Ofertas,
});

function Ofertas() {
  const list = [...products].sort((a, b) => discount(b) - discount(a));
  return (
    <PageShell title={<>Ofertas <span className="text-primary">do dia</span></>} subtitle="Os maiores descontos da loja, do maior para o menor. Pagando no Pix você ganha mais 5% OFF.">
      <div className="bg-fire mb-8 rounded-xl px-5 py-4 font-bold text-primary">Use o cupom <span className="rounded bg-background px-2 py-0.5">WHISE10</span> e ganhe 10% na primeira compra.</div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
    </PageShell>
  );
}
