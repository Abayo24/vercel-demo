export type Category =
  | "Whey Protein"
  | "Mass Gainers"
  | "Creatine"
  | "Pre Workout"
  | "BCAA"
  | "EAAs"
  | "Vitamins"
  | "Fish Oil"
  | "Electrolytes"
  | "Weight Loss"
  | "Testosterone Support"
  | "Women's Health"
  | "Joint Support"
  | "Meal Replacements"
  | "Protein Bars"
  | "Shakers & Accessories";

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  oldPrice?: number | null;
  rating: number;
  reviewCount: number;
  stock: number;
  flavors: string[];
  sizes: string[];
  proteinPerServing?: number | null;
  badge?: "Best Seller" | "New" | "Low Stock" | null;
  images: string[];
  goal?: string;
  benefits: string;
  ingredients: string;
  nutrition: string;
  usage: string;
  warnings: string;
  reviews: ProductReview[];
}

export interface ProductReview {
  name: string;
  county: string;
  rating: number;
  text: string;
  date: string;
}

export interface CartLine {
  productId: string;
  size: string;
  flavor: string;
  qty: number;
}

export interface Order {
  id: string;
  createdAt: string;
  customer: {
    name: string;
    phone: string;
    email?: string;
  };
  delivery: {
    county: string;
    town: string;
    address: string;
    notes?: string;
  };
  lines: {
    productId: string;
    name: string;
    size: string;
    flavor: string;
    qty: number;
    price: number;
  }[];
  total: number;
  status: "pending" | "confirmed" | "delivered" | "cancelled";
  source: "whatsapp";
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  tag: string;
  date: string;
  author: string;
  content: string[];
}
