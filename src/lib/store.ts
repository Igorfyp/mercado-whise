// Demo-only account and order storage in the browser (no real payments).
export type User = { name: string; email: string; password: string };
export type Order = {
  id: string; createdAt: number; total: number; method: string;
  items: { name: string; qty: number; price: number }[];
  address: string; name: string; refund?: number;
};

const get = <T,>(k: string, d: T): T => { try { return JSON.parse(localStorage.getItem(k) || "") as T; } catch { return d; } };
const set = (k: string, v: unknown) => localStorage.setItem(k, JSON.stringify(v));

export const users = () => get<User[]>("whise-users", []);
export const currentUser = () => get<User | null>("whise-session", null);
export function signUp(u: User) {
  if (users().some((x) => x.email === u.email)) throw new Error("Este e-mail já tem conta.");
  set("whise-users", [...users(), u]); set("whise-session", u);
}
export function signIn(email: string, password: string) {
  const u = users().find((x) => x.email === email && x.password === password);
  if (!u) throw new Error("E-mail ou senha incorretos.");
  set("whise-session", u);
}
export const signOut = () => localStorage.removeItem("whise-session");

export const orders = () => get<Order[]>("whise-orders", []);
export function saveOrder(o: Order) { set("whise-orders", [o, ...orders()]); }

export const STEPS = [
  ["Pagamento aprovado", "Pagamento confirmado pelo banco", 0],
  ["Nota fiscal emitida", "WHISE - Centro de Distribuição, São Paulo/SP", 1],
  ["Pedido separado e embalado", "Centro de Distribuição, São Paulo/SP", 5],
  ["Coletado pela transportadora", "Cajamar/SP", 18],
  ["Em trânsito", "Centro de triagem, Belo Horizonte/MG", 40],
  ["Em trânsito", "Centro de triagem, Recife/PE", 72],
  ["Chegou na unidade da sua cidade", "Unidade de distribuição local", 96],
  ["Saiu para entrega", "O entregador está a caminho", 110],
  ["Entregue", "Recebido no endereço de entrega", 116],
] as const;
/** Fictitious tracking: each step happens N hours after purchase (about 5 days total). */
export const stepFor = (createdAt: number, now = Date.now()) => {
  const h = (now - createdAt) / 3600000;
  let s = 0; STEPS.forEach((x, i) => { if (h >= x[2]) s = i; }); return s;
};
export function requestRefund(id: string) {
  set("whise-orders", orders().map((o) => (o.id === id ? { ...o, refund: Date.now() } : o)));
}
