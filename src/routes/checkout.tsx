import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageShell } from "@/components/site/PageShell";
import { useCart } from "@/lib/cart";
import { brl, shippingFor } from "@/lib/products";
import { currentUser, saveOrder, type User } from "@/lib/store";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Pagamento | WHISE" }, { name: "description", content: "Informe endereço, CPF e escolha Pix, cartão ou boleto." }, { property: "og:title", content: "Pagamento | WHISE" }, { property: "og:description", content: "Finalize sua compra na WHISE." }] }),
  component: Checkout,
});

const inp = "w-full rounded-lg border bg-card px-3 py-2 text-sm outline-none focus:border-accent";

function Checkout() {
  const { lines, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [method, setMethod] = useState<"pix" | "cartao" | "boleto">("pix");
  useEffect(() => setUser(currentUser()), []);
  const frete = shippingFor(subtotal);
  const total = subtotal + frete - (method === "pix" ? subtotal * 0.05 : 0);

  if (user === undefined) return null;
  if (!user) return <PageShell title="Pagamento"><p className="py-12 text-center">Para comprar, <Link to="/conta" className="font-bold text-primary">entre ou crie sua conta</Link>.</p></PageShell>;
  if (!lines.length) return <PageShell title="Pagamento"><p className="py-12 text-center">Seu carrinho está vazio. <Link to="/produtos" className="font-bold text-primary">Ver produtos</Link></p></PageShell>;

  function pay(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const id = "WH" + Date.now().toString().slice(-8);
    saveOrder({
      id, createdAt: Date.now(), total, method: { pix: "Pix", cartao: "Cartão de crédito", boleto: "Boleto" }[method],
      name: String(f.get("nome")),
      address: `${f.get("rua")}, ${f.get("numero")} - ${f.get("bairro")}, ${f.get("cidade")}/${f.get("uf")} - CEP ${f.get("cep")}`,
      items: lines.map((l) => ({ name: l.product.name, qty: l.qty, price: l.product.price })),
    });
    clear();
    sessionStorage.setItem("whise-notify", id);
    navigate({ to: "/pedido/$id", params: { id } });
  }

  const tab = (m: typeof method, t: string) => <button type="button" onClick={() => setMethod(m)} className={`flex-1 rounded-full border py-2 text-sm font-bold ${method === m ? "bg-primary text-primary-foreground border-primary" : ""}`}>{t}</button>;

  return (
    <PageShell title="Pagamento" subtitle="Compra 100% segura">
      <form onSubmit={pay} className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-xl border bg-card p-5 space-y-3">
            <h2 className="font-bold">1. Seus dados</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <input name="nome" required defaultValue={user.name} placeholder="Nome completo" className={inp} />
              <input name="cpf" required pattern="\d{3}\.?\d{3}\.?\d{3}-?\d{2}" placeholder="CPF (000.000.000-00)" className={inp} />
              <input name="email" required type="email" defaultValue={user.email} placeholder="E-mail" className={inp} />
              <input name="tel" required placeholder="Celular com DDD" className={inp} />
            </div>
          </section>
          <section className="rounded-xl border bg-card p-5 space-y-3">
            <h2 className="font-bold">2. Endereço de entrega</h2>
            <div className="grid gap-3 sm:grid-cols-4">
              <input name="cep" required placeholder="CEP" className={inp} />
              <input name="rua" required placeholder="Rua / Avenida" className={`${inp} sm:col-span-3`} />
              <input name="numero" required placeholder="Número" className={inp} />
              <input name="comp" placeholder="Complemento" className={inp} />
              <input name="bairro" required placeholder="Bairro" className={`${inp} sm:col-span-2`} />
              <input name="cidade" required placeholder="Cidade" className={`${inp} sm:col-span-3`} />
              <input name="uf" required maxLength={2} placeholder="UF" className={inp} />
            </div>
          </section>
          <section className="rounded-xl border bg-card p-5 space-y-4">
            <h2 className="font-bold">3. Forma de pagamento</h2>
            <div className="flex gap-2">{tab("pix", "Pix (-5%)")}{tab("cartao", "Cartão")}{tab("boleto", "Boleto")}</div>
            {method === "pix" && (
              <div className="rounded-lg bg-muted p-4 text-sm space-y-2">
                <p>Chave Pix (e-mail): <b>igor.andrei3558@gmail.com</b></p>
                <p>Copia e cola:</p>
                <code className="block break-all rounded bg-card p-2 text-xs">00020126580014BR.GOV.BCB.PIX0125igor.andrei3558@gmail.com5204000053039865802BR5905WHISE6005NATAL62070503***6304A1B2</code>
                <p className="text-muted-foreground">Após pagar, clique em "Confirmar pedido".</p>
              </div>
            )}
            {method === "cartao" && (
              <div className="grid gap-3 sm:grid-cols-4">
                <input required placeholder="Número do cartão" inputMode="numeric" className={`${inp} sm:col-span-4`} />
                <input required placeholder="Nome impresso no cartão" className={`${inp} sm:col-span-4`} />
                <input required placeholder="Validade (MM/AA)" className={`${inp} sm:col-span-2`} />
                <input required placeholder="CVV" maxLength={4} className={inp} />
                <select className={inp}>{[1, 2, 3, 4, 5, 6, 10].map((n) => <option key={n}>{n}x de {brl(total / n)}</option>)}</select>
              </div>
            )}
            {method === "boleto" && <p className="text-sm text-muted-foreground">O boleto é gerado após confirmar e vence em 3 dias úteis.</p>}
          </section>
        </div>
        <aside className="h-fit rounded-xl border bg-card p-5 space-y-2 text-sm">
          <h2 className="font-bold">Resumo</h2>
          {lines.map((l) => <div key={l.id} className="flex justify-between gap-2"><span>{l.qty}x {l.product.name}</span><span>{brl(l.qty * l.product.price)}</span></div>)}
          <div className="flex justify-between border-t pt-2"><span>Frete</span><span>{frete ? brl(frete) : "Grátis"}</span></div>
          {method === "pix" && <div className="flex justify-between text-accent"><span>Desconto Pix</span><span>-{brl(subtotal * 0.05)}</span></div>}
          <div className="flex justify-between text-xl font-extrabold"><span>Total</span><span className="text-primary">{brl(total)}</span></div>
          <button className="w-full rounded-full bg-primary py-3 font-extrabold text-primary-foreground glow">Confirmar pedido</button>
        </aside>
      </form>
    </PageShell>
  );
}
