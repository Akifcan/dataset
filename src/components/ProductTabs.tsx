import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "./ui/card";
import { Separator } from "./ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Star, Truck, RefreshCw } from "lucide-react";
import type { Review } from "../types/product";
import { useAnalytics, AnalyticsEventType } from "../lib/analytics";

interface ProductTabsProps {
  reviews: Review[];
}

export default function ProductTabs({ reviews }: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState("description");
  const { track } = useAnalytics();

  const handleTabChange = (newTab: string) => {
    // Track tab change
    track(AnalyticsEventType.TAB_CHANGE, {
      fromTab: activeTab,
      toTab: newTab,
    });

    setActiveTab(newTab);
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <Card className="mb-12 shadow-lg">
        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
        <TabsList className="w-full justify-start border-b rounded-none h-auto p-0">
          <TabsTrigger
            value="description"
            className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black"
          >
            Açıklama
          </TabsTrigger>
          <TabsTrigger
            value="features"
            className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black"
          >
            Özellikler
          </TabsTrigger>
          <TabsTrigger
            value="reviews"
            className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black"
          >
            Yorumlar ({reviews.length})
          </TabsTrigger>
          <TabsTrigger
            value="shipping"
            className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-black"
          >
            Kargo & İade
          </TabsTrigger>
        </TabsList>
        <div className="p-6">
          <TabsContent value="description" className="mt-0">
            <div className="prose max-w-none">
              <p className="text-gray-700 mb-4">
                Nike Air Max 270 React, konfor ve stilin mükemmel birleşimini sunar. Nike'ın en
                yüksek topuk Air yastıklamasına sahip bu ayakkabı, her adımınızda size bulut
                üzerinde yürüyormuşsunuz hissi verir.
              </p>
              <p className="text-gray-700 mb-4">
                React köpük teknolojisi, hafif ve dayanıklı bir yapı sağlarken, mükemmel esneklik
                ve enerji geri dönüşü sunar. Özel tasarlanmış mesh üst kısmı sayesinde ayaklarınız
                gün boyu nefes alabilir ve serin kalır.
              </p>
              <p className="text-gray-700 mb-4">
                Modern ve çarpıcı tasarımı ile spor salonundan sokağa, her ortamda dikkat çeken bu
                ayakkabı, günlük kullanımdan yoğun sporculuğa kadar her türlü aktivite için
                idealdir.
              </p>
              <p className="text-gray-700">
                Nike Air Max 270 React, sadece bir ayakkabı değil, bir yaşam tarzıdır. Kendinizi
                rahat hissedin, stilinizi konuşturun.
              </p>
            </div>
          </TabsContent>
          <TabsContent value="features" className="mt-0">
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-black mt-2" />
                <div>
                  <strong>Üst Malzeme:</strong> Mesh ve sentetik deri kombinasyonu
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-black mt-2" />
                <div>
                  <strong>Ara Taban:</strong> Nike React köpük teknolojisi
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-black mt-2" />
                <div>
                  <strong>Dış Taban:</strong> Kauçuk, maksimum tutuş için desenlendi
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-black mt-2" />
                <div>
                  <strong>Yastıklama:</strong> Max Air ünitesi, topuk bölgesinde 270 derece görünür
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-black mt-2" />
                <div>
                  <strong>Kapanma:</strong> Geleneksel bağcık sistemi
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-black mt-2" />
                <div>
                  <strong>Ağırlık:</strong> Yaklaşık 300 gram (tek ayakkabı, 42 numara baz alınarak)
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-black mt-2" />
                <div>
                  <strong>Kullanım Alanı:</strong> Günlük kullanım, yürüyüş, hafif koşu
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-black mt-2" />
                <div>
                  <strong>Bakım:</strong> Nemli bez ile silinebilir, makinede yıkanmamalıdır
                </div>
              </li>
            </ul>
          </TabsContent>
          <TabsContent value="reviews" className="mt-0">
            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review.id} className="border-b last:border-b-0 pb-6 last:pb-0">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-semibold">{review.name}</p>
                      <p className="text-sm text-gray-600">{review.date}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="shipping" className="mt-0">
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                  <Truck className="w-5 h-5" />
                  Kargo Bilgileri
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• 500 TL ve üzeri alışverişlerde kargo ücretsizdir.</li>
                  <li>• 500 TL altı alışverişlerde kargo ücreti 29,90 TL'dir.</li>
                  <li>• Siparişiniz 1-3 iş günü içerisinde kargoya verilir.</li>
                  <li>
                    • Teslimat süresi kargo firmasına ve bölgeye göre değişiklik gösterebilir.
                  </li>
                  <li>• Yurt dışı gönderim yapılmamaktadır.</li>
                </ul>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                  <RefreshCw className="w-5 h-5" />
                  İade Koşulları
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>
                    • Ürünü teslim aldığınız tarihten itibaren 14 gün içerisinde iade
                    edebilirsiniz.
                  </li>
                  <li>
                    • İade edilecek ürünün kullanılmamış, yıkanmamış ve etiketli olması
                    gerekmektedir.
                  </li>
                  <li>• İade kargo ücreti müşteriye aittir.</li>
                  <li>
                    • Ürün iadesi onaylandıktan sonra ödeme 3-5 iş günü içerisinde iade edilir.
                  </li>
                  <li>• İade işlemi için müşteri hizmetleri ile iletişime geçmeniz yeterlidir.</li>
                </ul>
              </div>
              <Separator />
              <div>
                <h3 className="font-semibold text-lg mb-3">Değişim</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>
                    • Beden veya renk değişimi için ürünü iade edip yeni sipariş
                    oluşturabilirsiniz.
                  </li>
                  <li>• Stokta olması durumunda değişim işlemi hızlandırılabilir.</li>
                </ul>
              </div>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </Card>
    </motion.div>
  );
}
