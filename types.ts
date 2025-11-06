export interface Product {
  id: string;
  name: string;
  price: string;
  image: string | null;
  description?: string;
}

export interface CatalogData {
  id: string;
  slug: string;
  editToken: string;
  businessName: string;
  category: string;
  whatsappNumber: string;
  logo: string | null;
  about?: string;
  email?: string;
  products: Product[];
  createdAt: string;
}
