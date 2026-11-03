import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Prose } from "@/components/site/PageShell";

export const Route = createFileRoute("/compra-segura")({
  head: () => ({ meta: [{ title: "Compra segura | WHISE" }, { name: "description", content: "Site protegido com criptografia. Aceitamos Pix (5% OFF), cartão de crédito em até 10x sem juros e boleto. Seus dados nunca são compartilhados." }, { property: "og:title", content: "Compra segura | WHISE" }, { property: "og:description", content: "Site protegido com criptografia. Aceitamos Pix (5% OFF), cartão de crédito em até 10x sem juros e boleto. Seus dados nunca são compartilhados." }] }),
  component: () => (
    <PageShell title="Compra segura">
      <Prose><p>Site protegido com criptografia. Aceitamos Pix (5% OFF), cartão de crédito em até 10x sem juros e boleto. Seus dados nunca são compartilhados.</p></Prose>
    </PageShell>
  ),
});
