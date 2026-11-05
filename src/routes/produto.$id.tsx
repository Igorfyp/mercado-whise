import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { Check, Minus, Plus, RotateCcw, ShieldCheck, ShoppingCart, Star, Truck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { brl, categories, discount, installment, products , imgStyle } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/produto/$id")({
  loader: ({ params }) => {
    const product = products.find((p) => p.id === params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} | WHISE` },
          { name: "description", content: loaderData.product.description },
          { property: "og:title", content: `${loaderData.product.name} | WHISE` },
          { property: "og:description", content: loaderData.product.description },
        ]
      : [{ title: "Produto indisponível | WHISE" }, { name: "robots", content: "noindex" }],
  }),
  component: Produto,
});

function Produto() {
  const { product: p } = Route.useLoaderData();
  const { add } = useCart();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const [cep, setCep] = useState("");
  const [frete, setFrete] = useState<string | null>(null);
  const cat = categories.find((c) => c.slug === p.category);
  const related = products.filter((x) => x.id !== p.id).slice(0, 4);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <nav className="text-xs text-muted-foreground">
        <Link to="/" className="hover:text-primary">Início</Link> / <Link to="/produtos" search={{ categoria: p.category }} className="hover:text-primary">{cat?.name}</Link> / <span className="text-foreground">{p.name}</span>
      </nav>
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="card-glow relative overflow-hidden rounded-2xl">
          <span className="absolute left-0 top-0 rounded-br-xl bg-hot px-3 py-1.5 font-bold text-hot-foreground">-{discount(p)}%</span>
          <img style={imgStyle(p)} src={p.image} alt={p.name} width={816} height={816} className="aspect-square w-full bg-white object-contain" />
        </div>
        <div>
          <h1 className="font-display text-4xl not-italic">{p.name}</h1>
          <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
            <span className="flex text-primary">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</span>
            {p.rating} · {p.reviews} avaliações
          </div>
          <p className="mt-6 text-hot line-through">{brl(p.oldPrice)}</p>
          <p className="text-5xl font-extrabold text-primary">{brl(p.price)}</p>
          <p className="text-sm text-muted-foreground">{installment(p.price)} · <span className="text-accent">5% OFF no Pix</span></p>
          <p className="mt-6">{p.description}</p>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center rounded-full border">
              <button aria-label="Diminuir" onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3"><Minus className="h-4 w-4" /></button>
              <span className="w-8 text-center font-bold">{qty}</span>
              <button aria-label="Aumentar" onClick={() => setQty((q) => q + 1)} className="p-3"><Plus className="h-4 w-4" /></button>
            </div>
            <button onClick={() => { add(p.id, qty); toast.success("Adicionado ao carrinho"); }} className="flex-1 rounded-full border border-primary py-3 font-bold text-primary hover:bg-primary hover:text-primary-foreground">
              <ShoppingCart className="mr-2 inline h-4 w-4" />Adicionar
            </button>
          </div>
          <button onClick={() => { add(p.id, qty); navigate({ to: "/checkout" }); }} className="mt-3 w-full rounded-full bg-primary py-3.5 font-extrabold text-primary-foreground glow">Comprar agora</button>

          <form onSubmit={(e) => { e.preventDefault(); setFrete(cep.replace(/\D/g, "").length === 8 ? `Chega em 3 a 7 dias úteis · ${p.price * qty >= 99 ? "Frete grátis" : "R$ 19,90"}` : "CEP inválido"); }} className="mt-6 flex gap-2">
            <input value={cep} onChange={(e) => setCep(e.target.value)} placeholder="Calcule o frete: digite seu CEP" className="flex-1 rounded-full border bg-card px-4 py-2 text-sm outline-none focus:border-accent" />
            <button className="rounded-full bg-secondary px-4 text-sm font-bold">OK</button>
          </form>
          {frete && <p className="mt-2 text-sm text-accent">{frete}</p>}

          <div className="mt-6 grid grid-cols-3 gap-2 text-center text-xs">
            <div className="rounded-lg border p-3"><Truck className="mx-auto mb-1 h-5 w-5 text-primary" />Frete grátis acima de R$99</div>
            <div className="rounded-lg border p-3"><RotateCcw className="mx-auto mb-1 h-5 w-5 text-primary" />7 dias para troca</div>
            <div className="rounded-lg border p-3"><ShieldCheck className="mx-auto mb-1 h-5 w-5 text-primary" />Garantia de 90 dias</div>
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border bg-card p-6">
          <h2 className="font-bold">Especificações</h2>
          <ul className="mt-3 space-y-2 text-sm">{p.specs.map((s) => <li key={s} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-accent" />{s}</li>)}</ul>
        </div>
        <div className="rounded-xl border bg-card p-6">
          <h2 className="font-bold">O que vem na caixa</h2>
          <ul className="mt-3 space-y-2 text-sm">{p.inBox.map((s) => <li key={s} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-accent" />{s}</li>)}</ul>
        </div>
      </div>

      <h2 className="font-display mt-14 text-3xl">Você também pode gostar</h2>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">{related.map((x) => <ProductCard key={x.id} p={x} />)}</div>
    </main>
  );
}
