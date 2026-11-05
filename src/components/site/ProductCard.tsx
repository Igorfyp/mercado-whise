import { Link } from "@tanstack/react-router";
import { ShoppingCart, Star } from "lucide-react";
import { toast } from "sonner";
import { brl, discount, type Product , imgStyle } from "@/lib/products";
import { useCart } from "@/lib/cart";

export function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();
  return (
    <div className="card-glow relative flex flex-col overflow-hidden rounded-xl p-3">
      <span className="absolute left-0 top-0 z-10 rounded-br-lg bg-hot px-2 py-1 text-xs font-bold text-hot-foreground">-{discount(p)}%</span>
      <Link to="/produto/$id" params={{ id: p.id }} className="block">
        <img style={imgStyle(p)} src={p.image} alt={p.name} loading="lazy" width={816} height={816} className="aspect-square w-full rounded-lg bg-black object-contain transition-transform hover:scale-105" />
        <h3 className="mt-2 text-center text-sm font-bold">{p.name}</h3>
      </Link>
      <div className="mt-1 flex items-center justify-center gap-1 text-xs text-muted-foreground">
        <span className="flex text-primary">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3 w-3 fill-current" />)}</span>
        {p.rating} ({p.reviews})
      </div>
      <p className="mt-1 text-xs text-hot line-through">{brl(p.oldPrice)}</p>
      <p className="text-xl font-extrabold text-primary">{brl(p.price)}</p>
      <button
        onClick={() => { add(p.id); toast.success(`${p.name} adicionado ao carrinho`); }}
        className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary py-1.5 text-sm font-bold text-primary-foreground hover:opacity-90"
      >
        <ShoppingCart className="h-4 w-4" /> Comprar
      </button>
    </div>
  );
}
