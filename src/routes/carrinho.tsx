import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { useCart } from "@/lib/cart";
import { brl, shippingFor, FREE_SHIPPING_MIN , imgStyle } from "@/lib/products";

export const Route = createFileRoute("/carrinho")({
  head: () => ({ meta: [{ title: "Carrinho | WHISE" }, { name: "description", content: "Revise os produtos do seu carrinho e finalize a compra." }, { property: "og:title", content: "Carrinho | WHISE" }, { property: "og:description", content: "Revise os produtos do seu carrinho." }] }),
  component: Carrinho,
});

function Carrinho() {
  const { lines, subtotal, setQty, remove } = useCart();
  const frete = shippingFor(subtotal);
  if (!lines.length) return <PageShell title="Carrinho"><p className="py-12 text-center text-muted-foreground">Seu carrinho está vazio. <Link to="/produtos" className="text-primary font-bold">Ver produtos</Link></p></PageShell>;
  return (
    <PageShell title="Carrinho" subtitle={`${lines.length} item(ns)`}>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          {lines.map((l) => (
            <div key={l.id} className="flex items-center gap-4 rounded-xl border bg-card p-3">
              <img style={imgStyle(l.product)} src={l.product.image} alt={l.product.name} loading="lazy" className="h-20 w-20 rounded-lg bg-white object-contain" />
              <div className="flex-1">
                <Link to="/produto/$id" params={{ id: l.id }} className="font-bold hover:text-primary">{l.product.name}</Link>
                <p className="text-primary font-extrabold">{brl(l.product.price)}</p>
              </div>
              <div className="flex items-center rounded-full border">
                <button aria-label="Diminuir" onClick={() => setQty(l.id, l.qty - 1)} className="p-2"><Minus className="h-4 w-4" /></button>
                <span className="w-6 text-center font-bold">{l.qty}</span>
                <button aria-label="Aumentar" onClick={() => setQty(l.id, l.qty + 1)} className="p-2"><Plus className="h-4 w-4" /></button>
              </div>
              <button aria-label="Remover" onClick={() => remove(l.id)} className="text-muted-foreground hover:text-hot"><Trash2 className="h-5 w-5" /></button>
            </div>
          ))}
        </div>
        <div className="h-fit rounded-xl border bg-card p-5 space-y-2">
          <div className="flex justify-between"><span>Subtotal</span><span>{brl(subtotal)}</span></div>
          <div className="flex justify-between"><span>Frete</span><span className="text-accent">{frete ? brl(frete) : "Grátis"}</span></div>
          {frete > 0 && <p className="text-xs text-muted-foreground">Faltam {brl(FREE_SHIPPING_MIN - subtotal)} para frete grátis</p>}
          <div className="flex justify-between border-t pt-2 text-xl font-extrabold"><span>Total</span><span className="text-primary">{brl(subtotal + frete)}</span></div>
          <Link to="/checkout" className="block rounded-full bg-primary py-3 text-center font-extrabold text-primary-foreground glow">Finalizar compra</Link>
        </div>
      </div>
    </PageShell>
  );
}
