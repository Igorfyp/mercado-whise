import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageShell } from "@/components/site/PageShell";
import { brl } from "@/lib/products";
import { currentUser, orders, signIn, signOut, signUp, STEPS, stepFor, type Order, type User } from "@/lib/store";

export const Route = createFileRoute("/conta")({
  head: () => ({ meta: [{ title: "Minha conta | WHISE" }, { name: "description", content: "Entre ou crie sua conta e acompanhe seus pedidos." }, { property: "og:title", content: "Minha conta | WHISE" }, { property: "og:description", content: "Entre ou crie sua conta WHISE." }] }),
  component: Conta,
});

const inp = "w-full rounded-lg border bg-card px-3 py-2 text-sm outline-none focus:border-accent";

function Conta() {
  const [user, setUser] = useState<User | null>(null);
  const [list, setList] = useState<Order[]>([]);
  const [mode, setMode] = useState<"entrar" | "criar">("entrar");
  const [err, setErr] = useState("");
  useEffect(() => { setUser(currentUser()); setList(orders()); }, []);

  if (user)
    return (
      <PageShell title={`Olá, ${user.name.split(" ")[0]}!`} subtitle={user.email}>
        <h2 className="mb-3 font-bold">Meus pedidos</h2>
        {list.length ? list.map((o) => (
          <Link key={o.id} to="/pedido/$id" params={{ id: o.id }} className="mb-2 flex justify-between rounded-xl border bg-card p-4 hover:border-accent">
            <span>#{o.id} · {o.refund ? "Reembolso solicitado" : STEPS[stepFor(o.createdAt)]![0]}</span><span className="font-bold text-primary">{brl(o.total)}</span>
          </Link>
        )) : <p className="text-muted-foreground">Nenhum pedido ainda. <Link to="/produtos" className="text-primary">Comprar agora</Link></p>}
        <button onClick={() => { signOut(); setUser(null); }} className="mt-6 rounded-full border px-5 py-2 text-sm font-bold">Sair</button>
      </PageShell>
    );

  return (
    <PageShell title={mode === "entrar" ? "Entrar" : "Criar conta"}>
      <form
        className="mx-auto max-w-sm space-y-3"
        onSubmit={(e) => {
          e.preventDefault(); setErr("");
          const f = new FormData(e.currentTarget);
          const email = String(f.get("email")).toLowerCase(), password = String(f.get("senha"));
          try {
            if (mode === "criar") signUp({ name: String(f.get("nome")), email, password }); else signIn(email, password);
            setUser(currentUser());
          } catch (x) { setErr((x as Error).message); }
        }}
      >
        {mode === "criar" && <input name="nome" required placeholder="Nome completo" className={inp} />}
        <input name="email" type="email" required placeholder="E-mail" className={inp} />
        <input name="senha" type="password" required minLength={6} placeholder="Senha (mín. 6 caracteres)" className={inp} />
        {err && <p className="text-sm text-hot">{err}</p>}
        <button className="w-full rounded-full bg-primary py-3 font-extrabold text-primary-foreground">{mode === "entrar" ? "Entrar" : "Criar conta"}</button>
        <button type="button" onClick={() => setMode(mode === "entrar" ? "criar" : "entrar")} className="w-full text-sm text-primary">
          {mode === "entrar" ? "Não tem conta? Criar agora" : "Já tenho conta"}
        </button>
      </form>
    </PageShell>
  );
}
