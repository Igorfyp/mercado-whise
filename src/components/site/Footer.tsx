import { Link } from "@tanstack/react-router";
import { Clock, Facebook, Instagram, Mail, Phone, Youtube } from "lucide-react";
import logo from "@/assets/whise-logo.png.asset.json";
import { STORE } from "@/lib/products";

export function Footer() {
  return (
    <footer className="mt-10 border-t">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2"><img src={logo.url} alt="WHISE" className="h-20 w-auto" loading="lazy" /></div>
        <div>
          <h3 className="mb-3 font-bold">Links Rápidos</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary">Início</Link></li>
            <li><Link to="/produtos" className="hover:text-primary">Categorias</Link></li>
            <li><Link to="/ofertas" className="hover:text-primary">Ofertas</Link></li>
            <li><Link to="/sobre" className="hover:text-primary">Sobre</Link></li>
            <li><Link to="/contato" className="hover:text-primary">Contato</Link></li>
            <li><Link to="/ajuda" className="hover:text-primary">Ajuda, trocas e entregas</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-bold">Atendimento</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href={`https://wa.me/${STORE.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary"><Phone className="h-4 w-4" />{STORE.phone}</a></li>
            <li><a href={`mailto:${STORE.email}`} className="flex items-center gap-2 hover:text-primary"><Mail className="h-4 w-4" />{STORE.email}</a></li>
            <li className="flex items-center gap-2"><Clock className="h-4 w-4" />{STORE.hours}</li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-bold">Redes Sociais</h3>
          <div className="flex gap-2">
            {[
              { href: "https://youtube.com", icon: Youtube, label: "YouTube" },
              { href: "https://instagram.com", icon: Instagram, label: "Instagram" },
              { href: "https://facebook.com", icon: Facebook, label: "Facebook" },
            ].map(({ href, icon: Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid h-9 w-9 place-items-center rounded-full border border-hot text-foreground hover:bg-hot">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 border-t px-4 py-5 text-xs text-muted-foreground sm:flex-row">
        <p>© 2026 WHISE. Todos os direitos reservados.</p>
        <div className="flex gap-3">
          <Link to="/compra-segura" className="hover:text-primary">Compra segura</Link>|
          <Link to="/termos" className="hover:text-primary">Termos de uso</Link>|
          <Link to="/privacidade" className="hover:text-primary">Política de privacidade</Link>
        </div>
      </div>
    </footer>
  );
}
