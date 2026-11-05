import fone from "@/assets/p-fone.jpg";
import watch from "@/assets/p-smartwatch.jpg";
import caixa from "@/assets/p-caixa.jpg";
import fryer from "@/assets/p-airfryer.jpg";
import mouse from "@/assets/p-mouse.jpg";
import celular from "@/assets/p-celular.jpg";
import headphone from "@/assets/p-headphone.jpg";
import beleza from "@/assets/p-beleza.jpg";
import cafeteira from "@/assets/p-cafeteira.jpg";
import ringlight from "@/assets/p-ringlight.jpg";
import garrafa from "@/assets/p-garrafa.jpg";
import mochila from "@/assets/p-mochila.jpg";

export type Category = { slug: string; name: string; image: string };

export const categories: Category[] = [
  { slug: "eletronicos", name: "Eletrônicos", image: celular },
  { slug: "acessorios", name: "Acessórios", image: headphone },
  { slug: "smartwatches", name: "Smartwatches", image: watch },
  { slug: "casa-cozinha", name: "Casa & Cozinha", image: fryer },
  { slug: "beleza", name: "Beleza & Cuidados", image: beleza },
];

export type Product = {
  id: string;
  name: string;
  category: string;
  image: string;
  price: number;
  oldPrice: number;
  rating: number;
  reviews: string;
  bestSeller?: boolean;
  description: string;
  specs: string[];
  inBox: string[];
  look?: string;
  flip?: boolean;
};

export const products: Product[] = [
  {
    id: "fone-bluetooth-pro", name: "Fone Bluetooth Pro", category: "acessorios", image: fone,
    price: 179.9, oldPrice: 299.9, rating: 4.8, reviews: "12,4k", bestSeller: true,
    description: "Fone sem fio com cancelamento de ruído, conexão rápida e estojo de carregamento que garante até 24h de uso.",
    specs: ["Bluetooth 5.3", "Até 6h por carga + 18h no estojo", "Resistente a suor (IPX4)", "Controle por toque", "Carregamento USB-C"],
    inBox: ["Par de fones", "Estojo de carregamento", "Cabo USB-C", "3 pares de borrachinhas"],
  },
  {
    id: "smartwatch-ultra", name: "Smartwatch Ultra", category: "smartwatches", image: watch,
    price: 259.9, oldPrice: 399.9, rating: 4.7, reviews: "8,9k", bestSeller: true,
    description: "Relógio inteligente com monitor de batimentos, contador de passos, notificações do celular e mais de 100 modos esportivos.",
    specs: ["Tela 1,43\" AMOLED", "Bateria até 7 dias", "À prova d'água (IP68)", "Compatível com Android e iOS", "Recebe chamadas e mensagens"],
    inBox: ["Smartwatch", "Pulseira de silicone", "Carregador magnético", "Manual em português"],
  },
  {
    id: "caixa-de-som-portatil", name: "Caixa de Som Portátil", category: "eletronicos", image: caixa,
    price: 249.9, oldPrice: 499.9, rating: 4.9, reviews: "15,7k", bestSeller: true,
    description: "Som potente com graves reforçados, bateria de longa duração e resistência à água para levar para qualquer lugar.",
    specs: ["Potência 20W RMS", "Bateria até 12h", "Resistente à água (IPX7)", "Bluetooth 5.0 + entrada P2", "Função TWS (pareia 2 caixas)"],
    inBox: ["Caixa de som", "Cabo de carregamento", "Cabo P2", "Manual"],
  },
  {
    id: "air-fryer-4l", name: "Air Fryer 4L", category: "casa-cozinha", image: fryer,
    price: 299.9, oldPrice: 549.9, rating: 4.8, reviews: "10,1k", bestSeller: true,
    description: "Fritadeira elétrica sem óleo com painel digital, 8 programas prontos e cesto antiaderente fácil de lavar.",
    specs: ["Capacidade 4 litros", "1400W", "Temperatura até 200°C", "Timer de 60 min", "Disponível em 127V e 220V"],
    inBox: ["Air fryer", "Cesto antiaderente", "Livro de receitas"],
  },
  {
    id: "mouse-gamer-rgb", name: "Mouse Gamer RGB", category: "acessorios", image: mouse,
    price: 124.9, oldPrice: 199.9, rating: 4.7, reviews: "7,6k", bestSeller: true,
    description: "Mouse com iluminação RGB, sensor de alta precisão e 7 botões programáveis para jogar ou trabalhar.",
    specs: ["Até 7200 DPI ajustável", "7 botões", "Cabo trançado 1,8m", "Iluminação RGB", "Pegada ergonômica"],
    inBox: ["Mouse", "Manual"],
  },
  {
    id: "smartphone-x5", name: "Smartphone X5 128GB", category: "eletronicos", image: celular,
    price: 1199.9, oldPrice: 1599.9, rating: 4.6, reviews: "3,2k",
    description: "Celular com tela grande, câmera tripla e bateria que dura o dia todo. Desbloqueado para todas as operadoras.",
    specs: ["Tela 6,5\" Full HD+", "128GB / 6GB RAM", "Câmera tripla 50MP", "Bateria 5000mAh", "Dual chip"],
    inBox: ["Smartphone", "Carregador", "Cabo USB-C", "Capinha", "Película aplicada"],
  },
  {
    id: "headphone-bass", name: "Headphone Bass Sem Fio", category: "acessorios", image: headphone,
    price: 219.9, oldPrice: 329.9, rating: 4.7, reviews: "5,4k",
    description: "Headphone confortável com almofadas macias, graves fortes e até 40h de bateria.",
    specs: ["Bluetooth 5.2", "Bateria até 40h", "Microfone embutido", "Dobrável", "Entrada P2 para uso com fio"],
    inBox: ["Headphone", "Cabo USB-C", "Cabo P2", "Bolsa de transporte"],
  },
  {
    id: "kit-maquiagem", name: "Kit Maquiagem Rosé", category: "beleza", image: beleza,
    price: 89.9, oldPrice: 149.9, rating: 4.8, reviews: "4,1k",
    description: "Kit com batom, gloss, base de batom e pincel profissional. Ótimo para presentear.",
    specs: ["Batom matte longa duração", "Gloss com brilho", "Pincel de cerdas macias", "Não testado em animais"],
    inBox: ["1 batom", "1 gloss", "1 batom nude", "1 pincel", "Necessaire"],
  },
  { id: "cafeteira-eletrica", name: "Cafeteira Elétrica 30 Xícaras", category: "casa-cozinha", image: cafeteira, price: 139.9, oldPrice: 219.9, rating: 4.7, reviews: "6,2k",
    description: "Cafeteira com jarra de vidro, placa que mantém o café quente e filtro permanente lavável.", specs: ["Capacidade 1,2L (30 xícaras)", "800W", "Corta-pingos", "127V ou 220V"], inBox: ["Cafeteira", "Jarra de vidro", "Filtro permanente"] },
  { id: "ring-light-tripe", name: "Ring Light 26cm com Tripé", category: "acessorios", image: ringlight, price: 99.9, oldPrice: 169.9, rating: 4.8, reviews: "9,3k",
    description: "Iluminação perfeita para fotos, vídeos e lives. Tripé ajustável até 2m e suporte para celular.", specs: ["3 tons de luz", "10 níveis de brilho", "Tripé até 2,1m", "Alimentação USB"], inBox: ["Ring light", "Tripé", "Suporte de celular", "Controle no cabo"] },
  { id: "garrafa-termica-inox", name: "Garrafa Térmica Inox 750ml", category: "casa-cozinha", image: garrafa, price: 59.9, oldPrice: 99.9, rating: 4.9, reviews: "11,8k",
    description: "Mantém bebidas geladas por 24h e quentes por 12h. Aço inox, não pega gosto e não vaza.", specs: ["750ml", "Parede dupla a vácuo", "Livre de BPA", "Gelado 24h / quente 12h"], inBox: ["Garrafa térmica"] },
  { id: "mochila-notebook", name: "Mochila Executiva para Notebook", category: "acessorios", image: mochila, price: 149.9, oldPrice: 259.9, rating: 4.7, reviews: "4,9k",
    description: "Mochila resistente à água com compartimento acolchoado para notebook até 15,6\" e vários bolsos.", specs: ["Notebook até 15,6\"", "Tecido impermeável", "Saída USB externa", "Alças acolchoadas"], inBox: ["Mochila"] },
];

export const discount = (p: Product) => Math.round((1 - p.price / p.oldPrice) * 100);
export const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const installment = (n: number) => `ou 10x de ${brl(n / 10)} sem juros`;

export const FREE_SHIPPING_MIN = 99;
export const SHIPPING_FEE = 19.9;
export const shippingFor = (subtotal: number) => (subtotal >= FREE_SHIPPING_MIN || subtotal === 0 ? 0 : SHIPPING_FEE);

export const STORE = {
  phone: "(84) 98185-0351",
  whatsapp: "5584981850351",
  email: "igor.andrei3558@gmail.com",
  hours: "Seg - Sex: 8h às 22h",
};

// Extra catalog: distinct model lines built from the base products, each with its own color look.
const lines = [
  ["Nova", 40], ["Prime", 90], ["Turbo", 150], ["Aurora", 200], ["Titan", 260],
  ["Neo", 310], ["Vibe", 20], ["Zen", 120], ["Blaze", 340], ["Orbit", 180],
] as const;
const kw: Record<string, string> = {
  "fone-bluetooth-pro": "earbuds", "smartwatch-ultra": "smartwatch", "caixa-de-som-portatil": "speaker",
  "air-fryer-4l": "kitchen,appliance", "mouse-gamer-rgb": "computer,mouse", "smartphone-x5": "smartphone",
  "headphone-bass": "headphones", "kit-maquiagem": "makeup", "cafeteira-eletrica": "coffee,maker",
  "ring-light-tripe": "ringlight", "garrafa-termica-inox": "bottle", "mochila-notebook": "backpack",
};
const series = ["S1", "Air", "Pro+", "Mini", "GT", "One", "Flex", "Ultra", "Go", "Elite"];
products.push(...products.slice().flatMap((b, bi) => lines.map(([l, hue], i) => ({
  ...b, id: `${b.id}-${i}`, bestSeller: false,
  name: `${b.name.split(" ").slice(0, 2).join(" ")} ${l} ${series[(i + bi) % 10]}`,
  image: `https://loremflickr.com/600/600/${kw[b.id] ?? "gadget"}?lock=${bi * 10 + i + 1}`,
  look: undefined as string | undefined && `hue-rotate(${hue}deg) saturate(${1 + (i % 3) * 0.3})${i % 2 ? " contrast(1.1)" : ""}`,
  flip: false,
  price: Math.round(b.price * (0.7 + i * 0.07)) - 0.1, oldPrice: Math.round(b.oldPrice * (0.7 + i * 0.07)) - 0.1,
}))));

export const imgStyle = (p: Product) => ({ filter: p.look, transform: p.flip ? "scaleX(-1)" : undefined });
