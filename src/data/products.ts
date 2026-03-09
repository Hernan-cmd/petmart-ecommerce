export type ProductCategory = "Alimentos" | "Snacks" | "Juguetes" | "Salud" | "Accesorios";
export type PetSpecies = "Perro" | "Gato" | "Ave" | "Otros";

export interface ProductVariant {
  id: string;
  sku: string;
  name: string; // ej: "3 KG", "15 KG", "Sabor Salmón"
  price: number;
  compareAtPrice?: number; // Para mostrar descuentos
  stock: number;
}

export interface Review {
  id: string;
  userName: string;
  rating: number; // 1-5
  comment: string;
  date: string;
  avatarUrl?: string;
}

export interface Product {
  id: string;
  baseSku: string;
  name: string;
  brand: string;
  category: ProductCategory;
  species: PetSpecies[];
  shortDescription: string;
  longDescription: string;
  nutritionalInfo?: string;
  images: string[];
  averageRating: number;
  totalReviews: number;
  variants: ProductVariant[];
  badges?: string[]; // ej: ["Nuevo", "-20%", "Más Vendido"]
}

export const mockProducts: Product[] = [
  {
    id: "prod_001",
    baseSku: "RC-DOG-MX",
    name: "Royal Canin Maxi Adult",
    brand: "Royal Canin",
    category: "Alimentos",
    species: ["Perro"],
    shortDescription: "Alimento seco premium diseñado específicamente para perros adultos de raza grande (26-44 kg). Ayuda a mantener huesos y articulaciones saludables.",
    longDescription: "Royal Canin Maxi Adult es una fórmula nutricional adaptada a las necesidades fisiológicas de perros adultos de razas grandes. Promueve una digestibilidad óptima gracias a una fórmula exclusiva que incluye proteínas de muy alta calidad y un aporte equilibrado de fibras dietéticas.",
    nutritionalInfo: "Proteína bruta: 26.0% - Grasa bruta: 17.0% - Ceniza bruta: 6.7% - Fibra bruta: 1.3% - Ácidos grasos Omega 3: 0.77% - EPA/DHA: 0.4%.",
    images: [
      "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?q=80&w=800&auto=format&fit=crop", // placeholder bowl
    ],
    averageRating: 4.8,
    totalReviews: 124,
    badges: ["Más Vendido"],
    variants: [
      { id: "var_001_3k", sku: "RC-DOG-MX-3K", name: "Saco 3 KG", price: 21990, stock: 15 },
      { id: "var_001_15k", sku: "RC-DOG-MX-15K", name: "Saco 15 KG", price: 65990, compareAtPrice: 72990, stock: 8 },
    ]
  },
  {
    id: "prod_002",
    baseSku: "PUP-SNK-BEEF",
    name: "Snacks Naturales de Carne",
    brand: "BarkNaturals",
    category: "Snacks",
    species: ["Perro"],
    shortDescription: "Trozos de carne de res 100% naturales, deshidratados lentamente para mantener todo su sabor.",
    longDescription: "Elaborados con un solo ingrediente: carne de vacuno de alta calidad. Sin preservantes, colorantes ni sabores artificiales, ideales para entrenar a tu mascota.",
    images: [
      "https://images.unsplash.com/photo-1623366302587-bca9bc0de8a6?q=80&w=800&auto=format&fit=crop",
    ],
    averageRating: 4.5,
    totalReviews: 89,
    badges: ["Orgánico"],
    variants: [
      { id: "var_002_200g", sku: "PUP-SNK-200G", name: "Bolsa 200g", price: 6500, stock: 45 },
      { id: "var_002_500g", sku: "PUP-SNK-500G", name: "Bolsa 500g", price: 14000, stock: 22 },
    ]
  },
  {
    id: "prod_003",
    baseSku: "PUR-CAT-STM",
    name: "Purina Cat Chow Esterilizados",
    brand: "Purina",
    category: "Alimentos",
    species: ["Gato"],
    shortDescription: "Fórmula especializada para gatos esterilizados, ayudando al control de peso y salud del tracto urinario.",
    longDescription: "Con niveles de proteína adaptados y un balance mineral adecuado para cuidar la salud urinaria. Su receta incluye ingredientes de alta asimilación para heces más firmes y con menos olor.",
    nutritionalInfo: "Proteína bruta mínima 36% - Grasa bruta mínima 9% - Fibra bruta máxima 5.5% - Calcio 1.0/1.5% - Fósforo 0.9/1.4%.",
    images: [
      "https://images.unsplash.com/photo-1548681528-6a5c45b66b42?q=80&w=800&auto=format&fit=crop", // placeholder cat food
    ],
    averageRating: 4.9,
    totalReviews: 312,
    badges: ["-15% Rebaja"],
    variants: [
      { id: "var_003_8k", sku: "PUR-CAT-STM-8K", name: "Saco 8 KG", price: 28890, compareAtPrice: 33990, stock: 5 },
    ]
  },
  {
    id: "prod_004",
    baseSku: "KONG-CL-M",
    name: "KONG Classic Juguete Interactivo",
    brand: "Kong",
    category: "Juguetes",
    species: ["Perro"],
    shortDescription: "El juguete estándar de oro para perros. Rebota de manera impredecible y puede ser rellenado con premios.",
    longDescription: "Hecho de goma roja natural muy resistente. Ideal para masticadores promedio. Satisface las necesidades instintivas de los perros y proporciona estimulación mental.",
    images: [
      "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?q=80&w=800&auto=format&fit=crop", // dog toy placeholder
    ],
    averageRating: 5.0,
    totalReviews: 845,
    variants: [
      { id: "var_004_s", sku: "KONG-CL-S", name: "Pequeño", price: 8990, stock: 12 },
      { id: "var_004_m", sku: "KONG-CL-M", name: "Mediano", price: 11990, stock: 24 },
      { id: "var_004_l", sku: "KONG-CL-L", name: "Grande", price: 14990, stock: 7 },
    ]
  }
];

export const featuredBrands = [
  { name: "Royal Canin", logo: "👑 Royal Canin" },
  { name: "Purina", logo: "🔵 Purina" },
  { name: "Kong", logo: "🔴 KONG" },
  { name: "Acana", logo: "🌾 Acana" },
  { name: "Bravecto", logo: "🛡️ Bravecto" }
];
