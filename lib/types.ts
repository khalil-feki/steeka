export type Product = {
  id: number;
  name: string;
  slug: string;
  description: string;
  category: string;
  badge?: string | null;
  imageUrl: string;
  rating: number;
  priceCents: number;
  originalPriceCents?: number | null;
  collectionId?: number | null;
};

export type Collection = {
  id: number;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
};

export type User = {
  id: number;
  email: string;
  name: string | null;
  phoneNumber: string | null;
  role: string;
  createdAt: string;
};
