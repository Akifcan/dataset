import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";
import { Heart, Minus, Plus, ShoppingCart } from "lucide-react";
import { useAnalytics, AnalyticsEventType } from "../lib/analytics";
import { MOCK_PRODUCT_DATA } from "../constants/mockData";

interface ProductActionsProps {
  quantity: number;
  isFavorite: boolean;
  selectedSize: string | null;
  selectedColor: string | null;
  onQuantityChange: (delta: number, oldQuantity: number, newQuantity: number) => void;
  onFavoriteToggle: (isFavorite: boolean) => void;
  onAddToCart: () => void;
}

export default function ProductActions({
  quantity,
  isFavorite,
  selectedSize,
  selectedColor,
  onQuantityChange,
  onFavoriteToggle,
  onAddToCart,
}: ProductActionsProps) {
  const { track } = useAnalytics();

  const handleQuantityChange = (delta: number) => {
    const newQuantity = Math.max(1, quantity + delta);

    // Track quantity change
    track(AnalyticsEventType.QUANTITY_CHANGE, {
      productId: MOCK_PRODUCT_DATA.sku,
      productName: MOCK_PRODUCT_DATA.name,
      oldQuantity: quantity,
      newQuantity: newQuantity,
    });

    onQuantityChange(delta, quantity, newQuantity);
  };

  const handleAddToCart = () => {
    // Track add to cart
    track(AnalyticsEventType.ADD_TO_CART, {
      productId: MOCK_PRODUCT_DATA.sku,
      productName: MOCK_PRODUCT_DATA.name,
      size: selectedSize,
      color: selectedColor,
      quantity: quantity,
      price: parseFloat(MOCK_PRODUCT_DATA.price.replace(/\./g, "").replace(",", ".")),
      currency: "TRY",
    });

    onAddToCart();
  };

  const handleFavoriteToggle = () => {
    const newFavoriteState = !isFavorite;

    // Track wishlist action
    track(
      newFavoriteState ? AnalyticsEventType.ADD_TO_WISHLIST : AnalyticsEventType.REMOVE_FROM_WISHLIST,
      {
        productId: MOCK_PRODUCT_DATA.sku,
        productName: MOCK_PRODUCT_DATA.name,
        isAdded: newFavoriteState,
      }
    );

    onFavoriteToggle(newFavoriteState);
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      className="space-y-3"
    >
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        {/* Quantity Selector */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="flex items-center justify-center border-2 border-gray-300 rounded-xl bg-white shadow-sm"
        >
          <motion.button
            onClick={() => handleQuantityChange(-1)}
            whileHover={{ scale: 1.1, backgroundColor: "#f3f4f6" }}
            whileTap={{ scale: 0.9 }}
            className="p-2.5 sm:p-3 rounded-l-xl transition-colors"
          >
            <Minus className="w-4 h-4 sm:w-5 sm:h-5" />
          </motion.button>
          <AnimatePresence mode="wait">
            <motion.span
              key={quantity}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="px-4 sm:px-6 py-2.5 sm:py-3 font-bold text-base sm:text-lg min-w-[60px] text-center"
            >
              {quantity}
            </motion.span>
          </AnimatePresence>
          <motion.button
            onClick={() => handleQuantityChange(1)}
            whileHover={{ scale: 1.1, backgroundColor: "#f3f4f6" }}
            whileTap={{ scale: 0.9 }}
            className="p-2.5 sm:p-3 rounded-r-xl transition-colors"
          >
            <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
          </motion.button>
        </motion.div>

        {/* Add to Cart Button */}
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
          <Button
            size="lg"
            className="w-full text-sm sm:text-base lg:text-lg py-3 sm:py-5 lg:py-6 bg-gradient-to-r from-black to-gray-800 hover:from-gray-800 hover:to-black shadow-lg"
            onClick={handleAddToCart}
          >
            <motion.div
              className="flex items-center justify-center gap-2"
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="whitespace-nowrap">Sepete Ekle</span>
            </motion.div>
          </Button>
        </motion.div>

        {/* Favorite Button */}
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto py-3 sm:py-5 lg:py-6 border-2 shadow-sm"
            onClick={handleFavoriteToggle}
          >
            <motion.div
              animate={
                isFavorite
                  ? {
                      scale: [1, 1.3, 1],
                      rotate: [0, -10, 10, -10, 0],
                    }
                  : {}
              }
              transition={{ duration: 0.5 }}
            >
              <Heart
                className={`w-5 h-5 sm:w-6 sm:h-6 transition-colors ${
                  isFavorite ? "fill-red-500 text-red-500" : ""
                }`}
              />
            </motion.div>
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}
