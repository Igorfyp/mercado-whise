// Demo-only account and order storage in the browser (no real payments).
export type User = { name: string; email: string; password: string };
export type Order = {
  id: string; createdAt: number; total: number; method: string;
  items: { name: string; qty: number; price: number }[];
  address: string; name: string;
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

export const STEPS = ["Pagamento aprovado", "Pedido separado", "Enviado para a transportadora", "Em trânsito", "Saiu para entrega", "Entregue"];
/** Fictitious tracking: advances one step every 40 seconds. */
export const stepFor = (createdAt: number, now = Date.now()) => Math.min(STEPS.length - 1, Math.floor((now - createdAt) / 40000));
