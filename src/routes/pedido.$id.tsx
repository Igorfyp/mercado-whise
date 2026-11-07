import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Circle, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import logo from "@/assets/whise-logo.png.asset.json";
import { PageShell } from "@/components/site/PageShell";
import { brl } from "@/lib/products";
import { orders, requestRefund, STEPS, stepFor, type Order } from "@/lib/store";

export const Route = createFileRoute("/pedido/$id")({
  head: () => ({ meta: [{ title: "Rastreio do pedido | WHISE" }, { name: "description", content: "Acompanhe seu pedido em tempo real." }, { property: "og:title", content: "Rastreio do pedido | WHISE" }, { property: "og:description", content: "Acompanhe seu pedido." }, { name: "robots", content: "noindex" }] }),
  component: Pedido,
});

const fmt = (t: number) => new Date(t).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });

function Pedido() {
  const { id } = Route.useParams();
  const [o, setO] = useState<Order | null | undefined>(undefined);
  const [now, setNow] = useState(Date.now());
  const [notify, setNotify] = useState(false);
  const load = () => setO(orders().find((x) => x.id === id) ?? null);
  useEffect(() => {
    load();
    if (sessionStorage.getItem("whise-notify") === id) {
      sessionStorage.removeItem("whise-notify");
      setTimeout(() => setNotify(true), 600);
      setTimeout(() => setNotify(false), 7000);
    }
    const t = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(t);
  }, [id]);
  if (o === undefined) return null;
  if (!o) return <PageShell title="Pedido não encontrado"><Link to="/conta" className="text-primary font-bold">Ver meus pedidos</Link></PageShell>;
  const step = stepFor(o.createdAt, now);
  const canRefund = !o.refund && now - o.createdAt < 7 * 24 * 3600000 + 116 * 3600000;

  return (
    <PageShell title={`Pedido #${o.id}`} subtitle="Compra confirmada! Obrigado por comprar na WHISE.">
      <div
        onClick={() => setNotify(false)}
        className={`fixed left-1/2 top-3 z-50 w-[92%] max-w-sm -translate-x-1/2 border bg-card/95 p-3 shadow-2xl backdrop-blur transition-all duration-500 ${typeof navigator !== "undefined" && /iPhone|iPad|Mac/.test(navigator.userAgent) ? "rounded-2xl" : "rounded-[2rem]"} ${notify ? "translate-y-0 opacity-100" : "-translate-y-40 opacity-0"}`}
      >
        <div className="flex items-center gap-2 text-xs text-muted-foreground"><span className={`grid h-8 w-8 place-items-center overflow-hidden bg-background ${typeof navigator !== "undefined" && /iPhone|iPad|Mac/.test(navigator.userAgent) ? "rounded-md" : "rounded-full"}`}><img src={logo.url} alt="WHISE" className="h-full w-full object-contain" /></span>WHISE · agora</div>
        <div className="mt-1 flex items-center justify-between gap-2"><p className="text-sm font-bold">Pagamento concluído</p><p className="text-base font-extrabold text-primary">{brl(o.total)}</p></div>
        <p className="text-sm">{o.method} de {brl(o.total)} aprovado para WHISE LTDA.</p>
      </div>

      {o.refund && (
        <div className="mb-6 rounded-xl border border-accent bg-card p-4 text-sm">
          <b>Reembolso solicitado em {fmt(o.refund)}.</b> O valor de {brl(o.total)} volta para você pelo mesmo meio de pagamento ({o.method}) em até 7 dias úteis.
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border bg-card p-5">
          <h2 className="mb-4 font-bold">Rastreio do pedido</h2>
          <ol className="space-y-4">
            {STEPS.map(([t, place, h], i) => (
              <li key={i} className={`flex gap-3 ${i <= step ? "" : "text-muted-foreground opacity-60"}`}>
                {i <= step ? <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" /> : <Circle className="h-5 w-5 shrink-0" />}
                <div>
                  <p className={i === step ? "font-bold text-primary" : "font-semibold"}>{t}</p>
                  <p className="text-xs">{place}{i <= step ? ` · ${fmt(o.createdAt + h * 3600000)}` : ""}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs text-muted-foreground">Código de rastreio: BR{o.id.slice(2)}WH · Previsão de entrega: {fmt(o.createdAt + 116 * 3600000)}</p>
        </div>
        <div className="h-fit rounded-xl border bg-card p-5 space-y-2 text-sm">
          <h2 className="font-bold">Detalhes</h2>
          {o.items.map((it) => <div key={it.name} className="flex justify-between gap-2"><span>{it.qty}x {it.name}</span><span>{brl(it.qty * it.price)}</span></div>)}
          <div className="flex justify-between border-t pt-2 font-extrabold"><span>Total ({o.method})</span><span className="text-primary">{brl(o.total)}</span></div>
          <p className="pt-2"><b>Entrega para:</b> {o.name}<br />{o.address}</p>
          {canRefund && (
            <button
              onClick={() => { if (confirm("Deseja solicitar o reembolso deste pedido?")) { requestRefund(o.id); load(); } }}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border py-2.5 font-bold hover:border-hot hover:text-hot"
            >
              <RotateCcw className="h-4 w-4" /> Solicitar reembolso
            </button>
          )}
        </div>
      </div>
    </PageShell>
  );
}
