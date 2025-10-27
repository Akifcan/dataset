import type { ProductData } from "../types/product";

export const MOCK_PRODUCT_DATA: ProductData = {
  name: "Nike Air Max 270 React",
  category: "Erkek Ayakkabı / Spor Ayakkabı",
  price: "2.999,00",
  oldPrice: "3.999,00",
  discount: "-25",
  rating: 4.5,
  reviewCount: 128,
  stockStatus: "Stokta var",
  sku: "NK-AM270-BLK-42",
  images: [
    "https://placehold.co/600x600/EEE/999?text=Nike+Shoe+1",
    "https://placehold.co/600x600/EEE/999?text=Nike+Shoe+2",
    "https://placehold.co/600x600/EEE/999?text=Nike+Shoe+3",
    "https://placehold.co/600x600/EEE/999?text=Nike+Shoe+4",
    "https://placehold.co/600x600/EEE/999?text=Nike+Shoe+5",
  ],
  sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
  colors: [
    { name: "Siyah", value: "#000000" },
    { name: "Beyaz", value: "#FFFFFF" },
    { name: "Mavi", value: "#3B82F6" },
  ],
  reviews: [
    {
      id: 1,
      name: "Ahmet Yılmaz",
      rating: 5,
      date: "15.03.2024",
      comment:
        "Çok rahat bir ayakkabı. Uzun süre yürüyünce bile ayağım ağrımıyor. Kesinlikle tavsiye ederim.",
    },
    {
      id: 2,
      name: "Elif Kaya",
      rating: 4,
      date: "10.03.2024",
      comment:
        "Kaliteli ürün, sadece beden biraz büyük geldi. Bir beden küçük almanızı öneririm.",
    },
    {
      id: 3,
      name: "Mehmet Demir",
      rating: 5,
      date: "05.03.2024",
      comment: "Nike kalitesi her zamanki gibi mükemmel. Tasarımı da çok şık.",
    },
    {
      id: 4,
      name: "Zeynep Çelik",
      rating: 4,
      date: "28.02.2024",
      comment: "Fiyat-performans açısından güzel. Hızlı kargo için teşekkürler.",
    },
    {
      id: 5,
      name: "Can Arslan",
      rating: 5,
      date: "20.02.2024",
      comment: "Spor yaparken çok rahat. Hem dayanıklı hem de hafif.",
    },
  ],
  relatedProducts: [
    {
      id: 1,
      name: "Nike Air Force 1",
      price: "3.499,00",
      image: "https://placehold.co/300x300/EEE/999?text=Air+Force+1",
    },
    {
      id: 2,
      name: "Nike Zoom Pegasus",
      price: "3.799,00",
      image: "https://placehold.co/300x300/EEE/999?text=Pegasus",
    },
    {
      id: 3,
      name: "Nike React Vision",
      price: "2.899,00",
      image: "https://placehold.co/300x300/EEE/999?text=React+Vision",
    },
    {
      id: 4,
      name: "Nike Air Max 90",
      price: "4.199,00",
      image: "https://placehold.co/300x300/EEE/999?text=Air+Max+90",
    },
  ],
};
