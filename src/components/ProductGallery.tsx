import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { useAnalytics, AnalyticsEventType } from "../lib/analytics";
import { MOCK_PRODUCT_DATA } from "../constants/mockData";

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export default function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [direction, setDirection] = useState(0);
  const { track } = useAnalytics();

  const handleImageChange = (fromIndex: number, toIndex: number, newDirection: number) => {
    setDirection(newDirection);
    setSelectedImage(toIndex);

    // Track image change
    track(AnalyticsEventType.PRODUCT_IMAGE_CHANGE, {
      productId: MOCK_PRODUCT_DATA.sku,
      productName: MOCK_PRODUCT_DATA.name,
      fromImageIndex: fromIndex,
      toImageIndex: toIndex,
    });
  };

  const handlePrevImage = () => {
    const newIndex = selectedImage === 0 ? images.length - 1 : selectedImage - 1;
    handleImageChange(selectedImage, newIndex, -1);
  };

  const handleNextImage = () => {
    const newIndex = selectedImage === images.length - 1 ? 0 : selectedImage + 1;
    handleImageChange(selectedImage, newIndex, 1);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9,
    }),
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className="space-y-4"
    >
      <div className="relative aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden group shadow-lg">
        <AnimatePresence initial={false} custom={direction}>
          <motion.img
            key={selectedImage}
            src={images[selectedImage]}
            alt={productName}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.3 },
              scale: { duration: 0.3 },
            }}
            className="absolute w-full h-full object-cover"
          />
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-black/5 backdrop-blur-[2px] flex items-center justify-center pointer-events-none"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileHover={{ scale: 1 }}
            className="bg-white/90 p-3 rounded-full"
          >
            <ZoomIn className="w-6 h-6 text-gray-700" />
          </motion.div>
        </motion.div>

        <motion.button
          onClick={handlePrevImage}
          whileHover={{ scale: 1.1, x: -5 }}
          whileTap={{ scale: 0.95 }}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm hover:bg-white p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10"
        >
          <ChevronLeft className="w-6 h-6" />
        </motion.button>
        <motion.button
          onClick={handleNextImage}
          whileHover={{ scale: 1.1, x: 5 }}
          whileTap={{ scale: 0.95 }}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm hover:bg-white p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10"
        >
          <ChevronRight className="w-6 h-6" />
        </motion.button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {images.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => {
                const newDirection = index > selectedImage ? 1 : -1;
                handleImageChange(selectedImage, index, newDirection);
              }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className={`w-2 h-2 rounded-full transition-all ${
                selectedImage === index ? "bg-white w-8" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 md:grid-cols-5 gap-2 md:gap-3">
        {images.map((image, index) => (
          <motion.button
            key={index}
            onClick={() => {
              const newDirection = index > selectedImage ? 1 : -1;
              handleImageChange(selectedImage, index, newDirection);
            }}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className={`aspect-square rounded-xl overflow-hidden border-3 transition-all shadow-md ${
              selectedImage === index
                ? "border-black ring-2 ring-black ring-offset-2"
                : "border-transparent hover:border-gray-300"
            }`}
          >
            <motion.img
              src={image}
              alt={`Thumbnail ${index + 1}`}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
