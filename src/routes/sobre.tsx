import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Prose } from "@/components/site/PageShell";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre a WHISE | Your choice is whise" },
      { name: "description", content: "Conheça a WHISE: loja online brasileira de produtos com bom preço, entrega rápida e atendimento de verdade." },
      { property: "og:title", content: "Sobre a WHISE" },
      { property: "og:description", content: "Quem somos e como trabalhamos." },
    ],
  }),
  component: () => (
    <PageShell title={<>Sobre a <span className="text-primary">WHISE</span></>}>
      <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[["+50 mil", "clientes atendidos"], ["4,8/5", "nota média"], ["27", "estados com entrega"], ["7 dias", "para trocar"]].map(([n, t]) => (
          <div key={t} className="rounded-xl border bg-card p-5 text-center"><p className="text-3xl font-extrabold text-primary">{n}</p><p className="text-xs text-muted-foreground">{t}</p></div>
        ))}
      </div>
      <Prose>
        <p>A WHISE nasceu com uma ideia simples: juntar em um só lugar os produtos que as pessoas usam no dia a dia — fone, relógio, caixa de som, air fryer, maquiagem — com preço justo e sem complicação na hora de comprar.</p>
        <h2>Como escolhemos os produtos</h2>
        <p>Testamos cada item antes de colocar na loja. Se não usaríamos, não vendemos. Trabalhamos com fornecedores que oferecem garantia e nota fiscal.</p>
        <h2>Nosso compromisso</h2>
        <p>Envio em até 24h úteis após a confirmação do pagamento, código de rastreio para todo pedido e atendimento por WhatsApp com gente de verdade.</p>
        <p><Link to="/contato" className="font-bold text-primary">Fale com a gente →</Link></p>
      </Prose>
    </PageShell>
  ),
});
