import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronDown, Menu, Search, ShoppingCart, Truck, User, X } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/whise-logo.png.asset.json";
import { categories } from "@/lib/products";
import { useCart } from "@/lib/cart";

const navCls = "rounded-full px-3 py-1 text-sm font-semibold transition-colors hover:text-primary";
const active = { className: "bg-primary text-primary-foreground hover:text-primary-foreground" };

export function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  return (
    <header className="relative z-30">
      <div className="mx-auto max-w-7xl px-4 pt-2">
        <div className="bg-fire flex items-center justify-center gap-2 rounded-full py-1.5 text-xs font-bold text-primary sm:text-sm">
          <Truck className="h-4 w-4" /> Frete grátis para todo o Brasil em compras acima de R$99!
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
        <Link to="/"><img src={logo.url} alt="WHISE — your choice is whise" className="h-12 w-auto sm:h-16" /></Link>

        <nav className="hidden items-center gap-2 md:flex">
          <Link to="/" className={navCls} activeProps={active} activeOptions={{ exact: true }}>Início</Link>
          <div className="group relative">
            <Link to="/produtos" className={`${navCls} inline-flex items-center gap-1`} activeProps={active}>
              Categorias <ChevronDown className="h-3 w-3" />
            </Link>
            <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100">
              <div className="w-52 rounded-xl border bg-card p-2 shadow-xl">
                {categories.map((c) => (
                  <Link key={c.slug} to="/produtos" search={{ categoria: c.slug }} className="block rounded-lg px-3 py-2 text-sm hover:bg-muted hover:text-primary">{c.name}</Link>
                ))}
                <Link to="/produtos" className="block rounded-lg px-3 py-2 text-sm font-bold text-accent hover:bg-muted">Ver todos</Link>
              </div>
            </div>
          </div>
          <Link to="/ofertas" className={navCls} activeProps={active}>Ofertas</Link>
          <Link to="/sobre" className={navCls} activeProps={active}>Sobre</Link>
          <Link to="/contato" className={navCls} activeProps={active}>Contato</Link>
        </nav>

        <div className="flex items-center gap-3">
          <button aria-label="Buscar" onClick={() => setSearchOpen((v) => !v)} className="hover:text-primary"><Search className="h-5 w-5" /></button>
          <Link to="/conta" aria-label="Minha conta" className="hover:text-primary"><User className="h-5 w-5" /></Link>
          <Link to="/carrinho" aria-label="Carrinho" className="relative hover:text-primary">
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-hot px-1 text-[10px] font-bold text-hot-foreground">{count}</span>}
          </Link>
          <button aria-label="Menu" className="md:hidden" onClick={() => setOpen((v) => !v)}>{open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button>
        </div>
      </div>

      {searchOpen && (
        <form
          className="mx-auto max-w-7xl px-4 pb-4"
          onSubmit={(e) => { e.preventDefault(); setSearchOpen(false); navigate({ to: "/produtos", search: { q } }); }}
        >
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="O que você está procurando?" className="w-full rounded-full border bg-card px-5 py-3 text-sm outline-none focus:border-accent" />
        </form>
      )}

      {open && (
        <nav className="mx-4 mb-4 grid gap-1 rounded-xl border bg-card p-3 md:hidden" onClick={() => setOpen(false)}>
          <Link to="/" className="rounded-lg px-3 py-2 font-semibold hover:bg-muted">Início</Link>
          <Link to="/produtos" className="rounded-lg px-3 py-2 font-semibold hover:bg-muted">Todos os produtos</Link>
          {categories.map((c) => (
            <Link key={c.slug} to="/produtos" search={{ categoria: c.slug }} className="rounded-lg px-6 py-1.5 text-sm text-muted-foreground hover:bg-muted">{c.name}</Link>
          ))}
          <Link to="/ofertas" className="rounded-lg px-3 py-2 font-semibold hover:bg-muted">Ofertas</Link>
          <Link to="/sobre" className="rounded-lg px-3 py-2 font-semibold hover:bg-muted">Sobre</Link>
          <Link to="/contato" className="rounded-lg px-3 py-2 font-semibold hover:bg-muted">Contato</Link>
          <Link to="/ajuda" className="rounded-lg px-3 py-2 font-semibold hover:bg-muted">Ajuda</Link>
        </nav>
      )}
    </header>
  );
}
