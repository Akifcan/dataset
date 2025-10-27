export interface Review {
  id: number;
  name: string;
  rating: number;
  date: string;
  comment: string;
}

export interface RelatedProduct {
  id: number;
  name: string;
  price: string;
  image: string;
}

export interface Color {
  name: string;
  value: string;
}

export interface ProductData {
  name: string;
  category: string;
  price: string;
  oldPrice: string;
  discount: string;
  rating: number;
  reviewCount: number;
  stockStatus: string;
  sku: string;
  images: string[];
  sizes: string[];
  colors: Color[];
  reviews: Review[];
  relatedProducts: RelatedProduct[];
}
