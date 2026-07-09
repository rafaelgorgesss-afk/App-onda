export type ProductType = "buy" | "quote"

export type Product = {
  id: string
  name: string
  category: "Masculino" | "Feminino" | "Acessórios" | "Uniformes"
  price: number
  salePrice?: number
  type: ProductType
  description: string
  image: string
  gallery: string[]
  colors: { name: string; hex: string }[]
  sizes: string[]
  fabric: string
  isNew?: boolean
  isBestSeller?: boolean
}

export const products: Product[] = [
  {
    id: "tee-wave",
    name: "Camiseta Wave Oversized",
    category: "Masculino",
    price: 189,
    type: "buy",
    description:
      "Camiseta de algodão pesado com caimento oversized e bordado discreto da onda no peito. Uma peça essencial, pensada para durar e envelhecer bem.",
    image: "/products/tee-wave.png",
    gallery: ["/products/tee-wave.png", "/products/tee-model.png", "/lookbook/urban.png"],
    colors: [
      { name: "Preto", hex: "#111111" },
      { name: "Off-white", hex: "#efece6" },
    ],
    sizes: ["PP", "P", "M", "G", "GG"],
    fabric: "100% algodão penteado 220g/m²",
    isNew: true,
    isBestSeller: true,
  },
  {
    id: "boardshorts",
    name: "Boardshort Costão",
    category: "Masculino",
    price: 249,
    salePrice: 199,
    type: "buy",
    description:
      "Boardshort de secagem rápida com corte moderno e acabamento resistente ao sal e ao sol. Feito para o mar e para a cidade.",
    image: "/products/boardshorts.png",
    gallery: ["/products/boardshorts.png", "/lookbook/beach.png"],
    colors: [
      { name: "Marinho", hex: "#1f2a3a" },
      { name: "Areia", hex: "#cbb99a" },
    ],
    sizes: ["38", "40", "42", "44", "46"],
    fabric: "Poliamida reciclada com proteção UV",
    isBestSeller: true,
  },
  {
    id: "hoodie",
    name: "Moletom Horizon",
    category: "Feminino",
    price: 329,
    type: "buy",
    description:
      "Moletom de gramatura alta com toque macio e caimento relaxado. Conforto premium para os dias de vento no costão.",
    image: "/products/hoodie.png",
    gallery: ["/products/hoodie.png", "/lookbook/rocks.png"],
    colors: [
      { name: "Off-white", hex: "#efece6" },
      { name: "Grafite", hex: "#3a3a3a" },
    ],
    sizes: ["PP", "P", "M", "G", "GG"],
    fabric: "Moletom flanelado 340g/m²",
    isNew: true,
  },
  {
    id: "windbreaker",
    name: "Corta-vento Maré",
    category: "Masculino",
    price: 459,
    type: "buy",
    description:
      "Jaqueta corta-vento em nylon leve com repelência à água. Compacta, dobra no próprio bolso e acompanha qualquer viagem.",
    image: "/products/windbreaker.png",
    gallery: ["/products/windbreaker.png", "/lookbook/urban.png"],
    colors: [{ name: "Preto", hex: "#111111" }],
    sizes: ["P", "M", "G", "GG"],
    fabric: "Nylon ripstop com revestimento DWR",
    isNew: true,
  },
  {
    id: "cap",
    name: "Boné Wave Six-Panel",
    category: "Acessórios",
    price: 129,
    type: "buy",
    description:
      "Boné estruturado de seis gomos com bordado da onda e fecho ajustável. O acabamento certo para completar o look.",
    image: "/products/cap.png",
    gallery: ["/products/cap.png"],
    colors: [
      { name: "Preto", hex: "#111111" },
      { name: "Areia", hex: "#cbb99a" },
    ],
    sizes: ["Único"],
    fabric: "Sarja de algodão estruturada",
    isBestSeller: true,
  },
  {
    id: "overshirt",
    name: "Overshirt Linho Litoral",
    category: "Feminino",
    price: 389,
    type: "buy",
    description:
      "Overshirt de linho com toque leve e respirável. Funciona como camisa ou jaqueta leve nas noites de verão.",
    image: "/products/overshirt.png",
    gallery: ["/products/overshirt.png", "/lookbook/rocks.png"],
    colors: [
      { name: "Areia", hex: "#cbb99a" },
      { name: "Off-white", hex: "#efece6" },
    ],
    sizes: ["PP", "P", "M", "G"],
    fabric: "100% linho",
    isNew: true,
  },
  {
    id: "uniform-custom",
    name: "Uniforme Personalizado",
    category: "Uniformes",
    price: 0,
    type: "quote",
    description:
      "Uniformes personalizados para equipes, escolas de surf e eventos. Escolha tecidos, cores e aplique sua identidade. Solicite um orçamento sob medida.",
    image: "/products/shorts.png",
    gallery: ["/products/shorts.png", "/lookbook/beach.png"],
    colors: [
      { name: "Sob medida", hex: "#111111" },
    ],
    sizes: ["PP", "P", "M", "G", "GG", "XG"],
    fabric: "Definido conforme projeto",
  },
]

export const categories = [
  { id: "masculino", label: "Masculino", image: "/lookbook/urban.png" },
  { id: "feminino", label: "Feminino", image: "/products/overshirt.png" },
  { id: "acessorios", label: "Acessórios", image: "/products/cap.png" },
  { id: "uniformes", label: "Uniformes", image: "/lookbook/beach.png" },
]

export function getProduct(id: string) {
  return products.find((p) => p.id === id)
}

export function formatPrice(value: number) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
  })
}
