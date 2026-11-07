import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { categories, products } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { PageShell } from "@/components/site/PageShell";

type Search = { categoria?: string | undefined; q?: string | undefined; ordem?: string | undefined };

export const Route = createFileRoute("/produtos")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    categoria: typeof s["categoria"] === "string" ? s["categoria"] : undefined,
    q: typeof s["q"] === "string" ? s["q"] : undefined,
    ordem: typeof s["ordem"] === "string" ? s["ordem"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Produtos e Categorias | WHISE" },
      { name: "description", content: "Veja todos os produtos da WHISE: eletrônicos, acessórios, smartwatches, casa & cozinha e beleza." },
      { property: "og:title", content: "Produtos | WHISE" },
      { property: "og:description", content: "Catálogo completo com preços baixos e frete grátis acima de R$99." },
    ],
  }),
  component: Produtos,
});

function Produtos() {
  const { categoria, q, ordem } = Route.useSearch();
  let list = products.filter((p) => (!categoria || p.category === categoria) && (!q || p.name.toLowerCase().includes(q.toLowerCase())));
  if (ordem === "menor") list = [...list].sort((a, b) => a.price - b.price);
  if (ordem === "maior") list = [...list].sort((a, b) => b.price - a.price);
  const [show, setShow] = useState(48);
  const cat = categories.find((c) => c.slug === categoria);
  const chip = "rounded-full border px-4 py-1.5 text-sm font-semibold hover:border-accent";
  const on = { className: "bg-primary text-primary-foreground border-primary" };

  return (
    <PageShell title={cat ? cat.name : q ? `Busca: "${q}"` : "Todos os produtos"} subtitle={`${list.length} produto(s) encontrado(s)`}>
      <div className="flex flex-wrap items-center gap-2">
        <Link to="/produtos" search={{}} className={chip} activeProps={on} activeOptions={{ includeSearch: true }}>Todos ({products.length})</Link>
        {categories.map((c) => (
          <Link key={c.slug} to="/produtos" search={{ categoria: c.slug }} className={chip} activeProps={on} activeOptions={{ includeSearch: true }}>
            {c.name} ({products.filter((p) => p.category === c.slug).length})
          </Link>
        ))}
        <div className="ml-auto flex gap-2 text-sm">
          <Link to="/produtos" search={(p) => ({ ...p, ordem: "menor" })} className="text-muted-foreground hover:text-primary">Menor preço</Link>·
          <Link to="/produtos" search={(p) => ({ ...p, ordem: "maior" })} className="text-muted-foreground hover:text-primary">Maior preço</Link>
        </div>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {list.slice(0, show).map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
      {show < list.length && <button onClick={() => setShow((n) => n + 48)} className="mx-auto mt-8 block rounded-full bg-primary px-8 py-3 font-bold text-primary-foreground">Ver mais produtos</button>}
      {list.length === 0 && <p className="py-16 text-center text-muted-foreground">Nenhum produto encontrado. <Link to="/produtos" className="text-primary">Ver todos</Link></p>}
    </PageShell>
  );
}
