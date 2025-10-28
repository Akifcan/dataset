import { motion } from "framer-motion";
import { Badge } from "./ui/badge";
import { Star, Sparkles } from "lucide-react";

interface ProductInfoProps {
  name: string;
  category: string;
  price: string;
  oldPrice: string;
  discount: string;
  rating: number;
  reviewCount: number;
  stockStatus: string;
  sku: string;
}

export default function ProductInfo({
  name,
  category,
  price,
  oldPrice,
  discount,
  rating,
  reviewCount,
  stockStatus,
  sku,
}: ProductInfoProps) {
  const fullStars = Math.floor(rating);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      transition={{
        staggerChildren: 0.1,
        delayChildren: 0.2,
      }}
    >
      <motion.div
        variants={itemVariants}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-2 mb-2"
      >
        <p className="text-sm text-gray-600 uppercase tracking-wider">{category}</p>
        <motion.div
          animate={{ rotate: [0, 20, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          <Sparkles className="w-4 h-4 text-yellow-500" />
        </motion.div>
      </motion.div>

      <motion.h1
        variants={itemVariants}
        transition={{ duration: 0.5 }}
        className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent break-words"
      >
        {name}
      </motion.h1>

      <motion.div
        variants={itemVariants}
        transition={{ duration: 0.5 }}
        className="flex flex-wrap items-center gap-2 sm:gap-4 mb-3 sm:mb-4"
      >
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + i * 0.1, type: "spring", stiffness: 200 }}
            >
              <Star
                className={`w-4 h-4 sm:w-5 sm:h-5 ${
                  i < fullStars ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                }`}
              />
            </motion.div>
          ))}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="ml-2 text-xs sm:text-sm text-gray-600"
          >
            ({reviewCount} değerlendirme)
          </motion.span>
        </div>
      </motion.div>

      <motion.div
        variants={itemVariants}
        transition={{ duration: 0.5 }}
        className="flex flex-wrap items-baseline gap-2 sm:gap-3 mb-3"
      >
        <motion.span
          className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-green-600 to-green-500 bg-clip-text text-transparent"
          whileHover={{ scale: 1.05 }}
        >
          ₺{price}
        </motion.span>
        <motion.span
          className="text-lg sm:text-xl text-gray-400 line-through"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          ₺{oldPrice}
        </motion.span>
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.9, type: "spring", stiffness: 200 }}
        >
          <Badge variant="destructive" className="text-xs sm:text-sm shadow-lg">
            %{discount}
          </Badge>
        </motion.div>
      </motion.div>

      <motion.div
        variants={itemVariants}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-2 text-sm"
      >
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Badge variant="secondary" className="bg-green-100 text-green-800 shadow-sm">
            {stockStatus}
          </Badge>
        </motion.div>
        <motion.span
          className="text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          SKU: {sku}
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
