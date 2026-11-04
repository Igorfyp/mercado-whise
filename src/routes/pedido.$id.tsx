import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Circle } from "lucide-react";
import { useEffect, useState } from "react";
import { PageShell } from "@/components/site/PageShell";
import { brl } from "@/lib/products";
import { orders, STEPS, stepFor, type Order } from "@/lib/store";

export const Route = createFileRoute("/pedido/$id")({
  head: () => ({ meta: [{ title: "Rastreio do pedido | WHISE" }, { name: "description", content: "Acompanhe seu pedido em tempo real." }, { property: "og:title", content: "Rastreio do pedido | WHISE" }, { property: "og:description", content: "Acompanhe seu pedido." }, { name: "robots", content: "noindex" }] }),
  component: Pedido,
});

function Pedido() {
  const { id } = Route.useParams();
  const [o, setO] = useState<Order | null | undefined>(undefined);
  const [now, setNow] = useState(Date.now());
  useEffect(() => { setO(orders().find((x) => x.id === id) ?? null); const t = setInterval(() => setNow(Date.now()), 5000); return () => clearInterval(t); }, [id]);
  if (o === undefined) return null;
  if (!o) return <PageShell title="Pedido não encontrado"><Link to="/conta" className="text-primary font-bold">Ver meus pedidos</Link></PageShell>;
  const step = stepFor(o.createdAt, now);
  return (
    <PageShell title={`Pedido #${o.id}`} subtitle="Compra confirmada! Obrigado por comprar na WHISE.">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border bg-card p-5">
          <h2 className="mb-4 font-bold">Rastreio em tempo real</h2>
          <ol className="space-y-4">
            {STEPS.map((s, i) => (
              <li key={s} className={`flex gap-3 ${i <= step ? "" : "text-muted-foreground"}`}>
                {i <= step ? <CheckCircle2 className="h-5 w-5 text-accent" /> : <Circle className="h-5 w-5" />}
                <span className={i === step ? "font-bold text-primary" : ""}>{s}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs text-muted-foreground">Código de rastreio: BR{o.id.slice(2)}WH · Atualiza automaticamente.</p>
        </div>
        <div className="rounded-xl border bg-card p-5 space-y-2 text-sm">
          <h2 className="font-bold">Detalhes</h2>
          {o.items.map((it) => <div key={it.name} className="flex justify-between"><span>{it.qty}x {it.name}</span><span>{brl(it.qty * it.price)}</span></div>)}
          <div className="flex justify-between border-t pt-2 font-extrabold"><span>Total ({o.method})</span><span className="text-primary">{brl(o.total)}</span></div>
          <p className="pt-2"><b>Entrega para:</b> {o.name}<br />{o.address}</p>
        </div>
      </div>
    </PageShell>
  );
}
