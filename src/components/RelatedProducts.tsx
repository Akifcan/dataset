import { motion } from "framer-motion";
import { Card } from "./ui/card";
import type { RelatedProduct } from "../types/product";
import { ShoppingBag } from "lucide-react";
import { useAnalytics, AnalyticsEventType } from "../lib/analytics";
import { MOCK_PRODUCT_DATA } from "../constants/mockData";

interface RelatedProductsProps {
  products: RelatedProduct[];
}

export default function RelatedProducts({ products }: RelatedProductsProps) {
  const { track } = useAnalytics();

  const handleProductClick = (product: RelatedProduct, index: number) => {
    // Track related product click
    track(AnalyticsEventType.RELATED_PRODUCT_CLICK, {
      clickedProductId: product.id.toString(),
      clickedProductName: product.name,
      currentProductId: MOCK_PRODUCT_DATA.sku,
      position: index,
    });
  };
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold mb-8 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent"
      >
        İlgili Ürünler
      </motion.h2>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {products.map((product, index) => (
          <motion.div key={product.id} variants={itemVariants} transition={{ duration: 0.5 }}>
            <motion.div
              whileHover={{ y: -10, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300 }}
              onClick={() => handleProductClick(product, index)}
            >
              <Card className="overflow-hidden shadow-md hover:shadow-2xl transition-shadow cursor-pointer group">
                <div className="relative aspect-square bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                  />
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-black/40 flex items-center justify-center"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      whileHover={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="bg-white rounded-full p-4"
                    >
                      <ShoppingBag className="w-6 h-6 text-black" />
                    </motion.div>
                  </motion.div>
                </div>
                <div className="p-5">
                  <motion.h3
                    className="font-semibold mb-2 text-base"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    {product.name}
                  </motion.h3>
                  <motion.p
                    className="text-xl font-bold bg-gradient-to-r from-green-600 to-green-500 bg-clip-text text-transparent"
                    whileHover={{ scale: 1.05 }}
                  >
                    ₺{product.price}
                  </motion.p>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
