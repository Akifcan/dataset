import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Separator } from "./components/ui/separator";
import ProductGallery from "./components/ProductGallery";
import ProductInfo from "./components/ProductInfo";
import SizeSelector from "./components/SizeSelector";
import ColorSelector from "./components/ColorSelector";
import ProductActions from "./components/ProductActions";
import QuickInfoCards from "./components/QuickInfoCards";
import ProductTabs from "./components/ProductTabs";
import RelatedProducts from "./components/RelatedProducts";
import CookieConsent from "./components/CookieConsent";
import { MOCK_PRODUCT_DATA } from "./constants/mockData";
import { useAnalytics, AnalyticsEventType } from "./lib/analytics";

function App() {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const { track, distinct } = useAnalytics();

  // Track distinct user and page load
  useEffect(() => {
    const pageLoadStart = performance.now();

    distinct({
      userId: "user-123",
      email: "user@example.com",
      plan: "premium",
    });

    // Track page load
    track(AnalyticsEventType.PAGE_LOAD, {
      page: window.location.pathname,
      loadTime: Math.round(pageLoadStart),
      userAgent: navigator.userAgent,
    });
  }, []);

  // Track product view on page load
  useEffect(() => {
    track(AnalyticsEventType.PRODUCT_VIEW, {
      productId: MOCK_PRODUCT_DATA.sku,
      productName: MOCK_PRODUCT_DATA.name,
      category: MOCK_PRODUCT_DATA.category,
      price: parseFloat(
        MOCK_PRODUCT_DATA.price.replace(/\./g, "").replace(",", ".")
      ),
      currency: "TRY",
      inStock: true,
    });
  }, []);

  // Track time on page
  useEffect(() => {
    const startTime = Date.now();

    return () => {
      const timeSpent = Math.round((Date.now() - startTime) / 1000);
      track(AnalyticsEventType.TIME_ON_PAGE, {
        seconds: timeSpent,
        page: window.location.pathname,
      });
    };
  }, [track]);

  const handleQuantityChange = (
    _delta: number,
    _oldQuantity: number,
    newQuantity: number
  ) => {
    setQuantity(newQuantity);
  };

  const handleFavoriteToggle = (isFavorite: boolean) => {
    setIsFavorite(isFavorite);
  };

  const handleAddToCart = () => {
    // This will be handled in ProductActions component
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 mb-8 sm:mb-12 lg:mb-16"
        >
          <ProductGallery
            images={MOCK_PRODUCT_DATA.images}
            productName={MOCK_PRODUCT_DATA.name}
          />

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <ProductInfo
              name={MOCK_PRODUCT_DATA.name}
              category={MOCK_PRODUCT_DATA.category}
              price={MOCK_PRODUCT_DATA.price}
              oldPrice={MOCK_PRODUCT_DATA.oldPrice}
              discount={MOCK_PRODUCT_DATA.discount}
              rating={MOCK_PRODUCT_DATA.rating}
              reviewCount={MOCK_PRODUCT_DATA.reviewCount}
              stockStatus={MOCK_PRODUCT_DATA.stockStatus}
              sku={MOCK_PRODUCT_DATA.sku}
            />

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Separator />
            </motion.div>

            <SizeSelector
              sizes={MOCK_PRODUCT_DATA.sizes}
              selectedSize={selectedSize}
              onSizeSelect={setSelectedSize}
            />

            <ColorSelector
              colors={MOCK_PRODUCT_DATA.colors}
              selectedColor={selectedColor}
              onColorSelect={setSelectedColor}
            />

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <Separator />
            </motion.div>

            <ProductActions
              quantity={quantity}
              isFavorite={isFavorite}
              selectedSize={selectedSize}
              selectedColor={selectedColor}
              onQuantityChange={handleQuantityChange}
              onFavoriteToggle={handleFavoriteToggle}
              onAddToCart={handleAddToCart}
            />

            <QuickInfoCards />
          </motion.div>
        </motion.div>

        <ProductTabs reviews={MOCK_PRODUCT_DATA.reviews} />

        <RelatedProducts products={MOCK_PRODUCT_DATA.relatedProducts} />
      </motion.div>

      {/* Floating background decorations */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="fixed top-20 right-20 w-64 h-64 bg-gradient-to-br from-purple-200/20 to-pink-200/20 rounded-full blur-3xl -z-10"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, -90, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="fixed bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-cyan-200/20 rounded-full blur-3xl -z-10"
      />

      {/* Cookie Consent Banner */}
      <CookieConsent />
    </div>
  );
}

export default App;
