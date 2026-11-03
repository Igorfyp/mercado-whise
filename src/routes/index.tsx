import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, CreditCard, Gem, Headphones, Mail, ShieldCheck, Star, Truck, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import hero from "@/assets/hero.jpg";
import gamer from "@/assets/banner-gamer.jpg";
import woman from "@/assets/why-woman.jpg";
import logo from "@/assets/whise-logo.png.asset.json";
import { categories, products } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "WHISE — Sua escolha, nosso compromisso" },
      { name: "description", content: "Eletrônicos, smartwatches, casa e beleza com até 50% OFF, entrega rápida e compra segura na WHISE." },
      { property: "og:title", content: "WHISE — Sua escolha, nosso compromisso" },
      { property: "og:description", content: "Produtos incríveis, qualidade garantida e frete grátis acima de R$99." },
    ],
  }),
  component: Index,
});

const perks = [
  { icon: ShieldCheck, t: "Compra Segura", d: "Seus dados protegidos", to: "/compra-segura" },
  { icon: Truck, t: "Entrega Rápida", d: "Para todo o Brasil", to: "/ajuda" },
  { icon: Headphones, t: "Suporte Especializado", d: "Sempre com você", to: "/contato" },
  { icon: Star, t: "Satisfação Garantida", d: "Ou seu dinheiro de volta", to: "/ajuda" },
] as const;

const reasons = [
  { icon: Gem, t: "Produtos de Alta Qualidade", to: "/sobre" },
  { icon: Zap, t: "Entrega Rápida e Segura", to: "/ajuda" },
  { icon: Headphones, t: "Suporte 24h para você", to: "/contato" },
  { icon: CreditCard, t: "Diversas Formas de Pagamento", to: "/compra-segura" },
] as const;

const reviews = [
  { n: "Lucas Mendes", t: "Produtos incríveis e entrega muito rápida! Recomendo demais!" },
  { n: "Ana Souza", t: "Loja top! Qualidade excelente e atendimento nota 10!" },
  { n: "Pedro Oliveira", t: "Comprei e chegou certinho, muito satisfeito!" },
  { n: "Juliana Castro", t: "A air fryer chegou em 3 dias, bem embalada. Já indiquei pras amigas." },
  { n: "Rafael Lima", t: "O fone é muito bom pelo preço. Bateria dura bastante." },
  { n: "Camila Rocha", t: "Tive um problema com o tamanho e trocaram sem burocracia." },
];

function Index() {
  const [page, setPage] = useState(0);
  const pages = Math.ceil(reviews.length / 3);
  const best = products.filter((p) => p.bestSeller);

  return (
    <main>
      {/* HERO */}
      <section className="relative -mt-28 overflow-hidden pt-28">
        <img src={hero} alt="Mulher ouvindo música com fone WHISE" width={1920} height={960} className="absolute inset-0 h-full w-full object-cover object-[70%_center]" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:py-28">
          <span className="rounded-md bg-primary px-2 py-0.5 text-xs font-extrabold text-primary-foreground">WHISE</span>
          <h1 className="font-display mt-3 text-5xl leading-[0.95] sm:text-7xl">Sua escolha,<br /><span className="text-accent">nosso compromisso.</span></h1>
          <p className="mt-5 max-w-md text-lg">Produtos incríveis, qualidade garantida e a melhor experiência de compra!</p>
          <Link to="/produtos" className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground glow hover:opacity-90">Comprar agora <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      {/* PERKS */}
      <section className="border-y">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-5 lg:grid-cols-4">
          {perks.map(({ icon: Icon, t, d, to }) => (
            <Link key={t} to={to} className="flex items-center gap-3 rounded-lg p-2 hover:bg-card">
              <Icon className="h-8 w-8 shrink-0 text-primary" />
              <div><p className="text-sm font-bold">{t}</p><p className="text-xs text-muted-foreground">{d}</p></div>
            </Link>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-14 lg:grid-cols-[240px_1fr]">
        <div>
          <span className="font-display text-2xl text-hot">///</span>
          <h2 className="font-display text-4xl not-italic">Nossas <span className="text-primary">Categorias</span></h2>
          <p className="mt-2 text-sm text-muted-foreground">Explore nossas categorias e encontre o que você precisa!</p>
          <Link to="/produtos" className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-bold text-primary-foreground">Ver todas <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((c) => (
            <Link key={c.slug} to="/produtos" search={{ categoria: c.slug }} className="card-glow group overflow-hidden rounded-xl">
              <img src={c.image} alt={c.name} loading="lazy" width={816} height={816} className="aspect-[4/5] w-full object-cover transition-transform group-hover:scale-105" />
              <p className="py-2 text-center text-sm font-bold">{c.name}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="mx-auto max-w-7xl px-4 pb-14">
        <div className="relative text-center">
          <h2 className="font-display text-4xl"><span className="text-hot">////</span> Mais <span className="text-primary">Vendidos</span></h2>
          <p className="mt-1 text-sm text-muted-foreground">Produtos que estão fazendo sucesso entre nossos clientes!</p>
          <Link to="/produtos" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-hot sm:absolute sm:right-0 sm:top-2">Ver todos <ChevronRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {best.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      {/* BANNER */}
      <section className="relative overflow-hidden">
        <img src={gamer} alt="Jovem jogando no celular" loading="lazy" width={1920} height={800} className="absolute inset-0 h-full w-full object-cover object-left" />
        <div className="absolute inset-0 bg-gradient-to-l from-background/80 via-transparent to-transparent" />
        <div className="relative mx-auto flex max-w-7xl justify-end px-4 py-20 sm:py-28">
          <div className="max-w-md">
            <span className="font-display text-2xl text-hot">///</span>
            <h2 className="font-display text-5xl leading-none sm:text-6xl">Qualidade que<br /><span className="text-primary">você sente!</span></h2>
            <p className="mt-4">Produtos selecionados para você ter o melhor sempre.</p>
            <Link to="/ofertas" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground">Comprar agora <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="relative overflow-hidden">
        <img src={woman} alt="Cliente com sacola WHISE" loading="lazy" width={1024} height={768} className="absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover lg:block" />
        <img src={logo.url} alt="" aria-hidden className="absolute bottom-16 right-[24%] hidden w-36 rotate-[-6deg] lg:block" />
        <div className="relative mx-auto max-w-7xl px-4 py-14">
          <h2 className="font-display text-4xl not-italic"><span className="text-primary">Por</span> que comprar na <span className="text-primary">WHISE?</span></h2>
          <p className="mt-1 text-sm">Porque aqui você encontra o melhor em um só lugar!</p>
          <div className="mt-8 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {reasons.map(({ icon: Icon, t, to }) => (
              <Link key={t} to={to} className="rounded-xl border bg-card/80 p-4 text-center hover:border-accent">
                <Icon className="mx-auto h-8 w-8 text-primary" />
                <p className="mt-3 text-sm font-bold">{t}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-4xl not-italic text-primary">O que nossos clientes dizem?</h2>
            <p className="mt-1 text-sm">A confiança de milhares de clientes em todo o Brasil!</p>
          </div>
          <div className="flex gap-2">
            <button aria-label="Anterior" onClick={() => setPage((p) => (p - 1 + pages) % pages)} className="grid h-9 w-9 place-items-center rounded-lg border border-hot hover:bg-hot"><ChevronLeft className="h-4 w-4" /></button>
            <button aria-label="Próximo" onClick={() => setPage((p) => (p + 1) % pages)} className="grid h-9 w-9 place-items-center rounded-lg border border-hot hover:bg-hot"><ChevronRight className="h-4 w-4" /></button>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {reviews.slice(page * 3, page * 3 + 3).map((r) => (
            <div key={r.n} className="rounded-xl border bg-card p-5">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-full border-2 border-accent bg-muted font-bold">{r.n.split(" ").map((x) => x[0]).join("")}</div>
                <div><p className="font-bold">{r.n}</p><span className="flex text-primary">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</span></div>
              </div>
              <p className="mt-4 text-sm">"{r.t}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="mx-auto max-w-7xl px-4">
        <form
          onSubmit={(e) => { e.preventDefault(); (e.target as HTMLFormElement).reset(); toast.success("Inscrição feita! Você vai receber nossas ofertas."); }}
          className="bg-fire rounded-2xl p-[2px] glow"
        >
          <div className="flex flex-col items-center gap-5 rounded-2xl bg-background/90 p-6 md:flex-row">
            <Mail className="h-14 w-14 shrink-0 text-accent" />
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-extrabold">Receba ofertas exclusivas!</h3>
              <p className="text-sm text-muted-foreground">Deixe seu e-mail e seja o primeiro a saber das nossas promoções.</p>
            </div>
            <div className="flex w-full max-w-md overflow-hidden rounded-full bg-foreground">
              <input required type="email" placeholder="Digite seu e-mail..." className="flex-1 bg-transparent px-4 py-3 text-sm text-background outline-none" />
              <button className="rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground">Inscrever-se</button>
            </div>
          </div>
        </form>
      </section>
    </main>
  );
}
