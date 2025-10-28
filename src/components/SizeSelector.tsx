import { motion } from "framer-motion";
import { useAnalytics, AnalyticsEventType } from "../lib/analytics";
import { MOCK_PRODUCT_DATA } from "../constants/mockData";

interface SizeSelectorProps {
  sizes: string[];
  selectedSize: string | null;
  onSizeSelect: (size: string) => void;
}

export default function SizeSelector({
  sizes,
  selectedSize,
  onSizeSelect,
}: SizeSelectorProps) {
  const { track } = useAnalytics();

  const handleSizeClick = (size: string) => {
    onSizeSelect(size);

    // Track size selection
    track(AnalyticsEventType.SIZE_SELECT, {
      productId: MOCK_PRODUCT_DATA.sku,
      productName: MOCK_PRODUCT_DATA.name,
      selectedSize: size,
    });
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <h3 className="font-semibold mb-3 text-base sm:text-lg">Beden Seçimi</h3>
      <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-8 gap-2">
        {sizes.map((size, index) => (
          <motion.button
            key={size}
            onClick={() => handleSizeClick(size)}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + index * 0.05, type: "spring", stiffness: 200 }}
            whileHover={{ scale: 1.1, y: -3 }}
            whileTap={{ scale: 0.95 }}
            className={`py-2 sm:py-3 px-2 sm:px-3 border-2 rounded-xl transition-all font-semibold text-sm sm:text-base ${
              selectedSize === size
                ? "border-black bg-black text-white shadow-lg"
                : "border-gray-300 hover:border-gray-500 bg-white hover:bg-gray-50"
            }`}
          >
            <motion.span
              animate={selectedSize === size ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.3 }}
            >
              {size}
            </motion.span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
