import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";
import { PageShell } from "@/components/site/PageShell";
import { STORE } from "@/lib/products";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato e Atendimento | WHISE" },
      { name: "description", content: "Fale com a WHISE pelo WhatsApp, e-mail ou formulário. Atendimento de segunda a sexta, das 8h às 22h." },
      { property: "og:title", content: "Contato | WHISE" },
      { property: "og:description", content: "Atendimento por WhatsApp, e-mail e formulário." },
    ],
  }),
  component: Contato,
});

const input = "w-full rounded-lg border bg-card px-4 py-3 text-sm outline-none focus:border-accent";

function Contato() {
  return (
    <PageShell title={<>Fale <span className="text-primary">conosco</span></>} subtitle="Respondemos em até 2 horas no horário de atendimento.">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-3">
          <a href={`https://wa.me/${STORE.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-xl border bg-card p-5 hover:border-accent"><MessageCircle className="h-7 w-7 text-primary" /><div><p className="font-bold">WhatsApp</p><p className="text-sm text-muted-foreground">{STORE.phone}</p></div></a>
          <a href={`tel:+${STORE.whatsapp}`} className="flex items-center gap-4 rounded-xl border bg-card p-5 hover:border-accent"><Phone className="h-7 w-7 text-primary" /><div><p className="font-bold">Telefone</p><p className="text-sm text-muted-foreground">{STORE.phone}</p></div></a>
          <a href={`mailto:${STORE.email}`} className="flex items-center gap-4 rounded-xl border bg-card p-5 hover:border-accent"><Mail className="h-7 w-7 text-primary" /><div><p className="font-bold">E-mail</p><p className="text-sm text-muted-foreground">{STORE.email}</p></div></a>
          <div className="flex items-center gap-4 rounded-xl border bg-card p-5"><Clock className="h-7 w-7 text-primary" /><div><p className="font-bold">Horário</p><p className="text-sm text-muted-foreground">{STORE.hours} · Sáb: 9h às 14h</p></div></div>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); (e.target as HTMLFormElement).reset(); toast.success("Mensagem enviada! Vamos responder em breve."); }} className="grid gap-3 rounded-xl border bg-card p-6">
          <input required placeholder="Seu nome" className={input} />
          <input required type="email" placeholder="Seu e-mail" className={input} />
          <select className={input} defaultValue=""><option value="" disabled>Assunto</option><option>Dúvida sobre produto</option><option>Meu pedido</option><option>Troca ou devolução</option><option>Outro</option></select>
          <input placeholder="Número do pedido (opcional)" className={input} />
          <textarea required rows={5} placeholder="Sua mensagem" className={input} />
          <button className="rounded-full bg-primary py-3 font-bold text-primary-foreground">Enviar mensagem</button>
        </form>
      </div>
    </PageShell>
  );
}
