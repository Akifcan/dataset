import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { Color } from "../types/product";
import { useAnalytics, AnalyticsEventType } from "../lib/analytics";
import { MOCK_PRODUCT_DATA } from "../constants/mockData";

interface ColorSelectorProps {
  colors: Color[];
  selectedColor: string | null;
  onColorSelect: (colorName: string) => void;
}

export default function ColorSelector({
  colors,
  selectedColor,
  onColorSelect,
}: ColorSelectorProps) {
  const { track } = useAnalytics();

  const handleColorClick = (colorName: string) => {
    onColorSelect(colorName);

    // Track color selection
    track(AnalyticsEventType.COLOR_SELECT, {
      productId: MOCK_PRODUCT_DATA.sku,
      productName: MOCK_PRODUCT_DATA.name,
      selectedColor: colorName,
    });
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      <h3 className="font-semibold mb-3 text-base sm:text-lg">Renk Seçimi</h3>
      <div className="flex flex-wrap gap-3 sm:gap-4">
        {colors.map((color, index) => (
          <motion.button
            key={color.name}
            onClick={() => handleColorClick(color.name)}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 + index * 0.1, type: "spring", stiffness: 200 }}
            whileHover={{ scale: 1.15, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-full transition-all ${
              selectedColor === color.name ? "ring-2 sm:ring-4 ring-black ring-offset-2" : ""
            }`}
            title={color.name}
          >
            <motion.div
              className="w-full h-full rounded-full shadow-lg"
              style={{
                backgroundColor: color.value,
                border: color.name === "Beyaz" ? "2px solid #e5e7eb" : "none",
              }}
              animate={
                selectedColor === color.name
                  ? { scale: [1, 0.9, 1] }
                  : {}
              }
              transition={{ duration: 0.3 }}
            />
            {selectedColor === color.name && (
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="bg-white rounded-full p-1 shadow-lg">
                  <Check className="w-4 h-4 text-black" />
                </div>
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
