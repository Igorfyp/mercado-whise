import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Prose } from "@/components/site/PageShell";

export const Route = createFileRoute("/privacidade")({
  head: () => ({ meta: [{ title: "Política de privacidade | WHISE" }, { name: "description", content: "Usamos seus dados apenas para processar pedidos e enviar ofertas, se você autorizar, conforme a LGPD. Você pode pedir a exclusão a qualquer momento." }, { property: "og:title", content: "Política de privacidade | WHISE" }, { property: "og:description", content: "Usamos seus dados apenas para processar pedidos e enviar ofertas, se você autorizar, conforme a LGPD. Você pode pedir a exclusão a qualquer momento." }] }),
  component: () => (
    <PageShell title="Política de privacidade">
      <Prose><p>Usamos seus dados apenas para processar pedidos e enviar ofertas, se você autorizar, conforme a LGPD. Você pode pedir a exclusão a qualquer momento.</p></Prose>
    </PageShell>
  ),
});
