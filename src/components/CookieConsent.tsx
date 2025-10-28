import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie } from "lucide-react";
import { Button } from "./ui/button";
import { setConsentCookie, getConsentCookie } from "../lib/cookies";

const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const consent = getConsentCookie();
    if (!consent) {
      // Show banner after a small delay for better UX
      const timer = setTimeout(() => {
        setShowBanner(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    setConsentCookie("accepted");
    setShowBanner(false);
    // Reload to enable analytics
    window.location.reload();
  };

  const handleReject = () => {
    setConsentCookie("rejected");
    setShowBanner(false);
    // Reload to disable analytics
    window.location.reload();
  };

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
        >
          <div className="container mx-auto max-w-6xl">
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-200 p-4 md:p-6 lg:p-8"
            >
              <div className="flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-4 lg:gap-6">
                {/* Icon */}
                <motion.div
                  initial={{ rotate: -20 }}
                  animate={{ rotate: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex-shrink-0"
                >
                  <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-xl">
                    <Cookie className="w-6 h-6 text-white" />
                  </div>
                </motion.div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-base md:text-lg lg:text-xl font-bold text-gray-900 mb-2">
                    Çerez Politikası
                  </h3>
                  <p className="text-xs md:text-sm lg:text-base text-gray-600 leading-relaxed">
                    Web sitemizde deneyiminizi geliştirmek ve hizmetlerimizi
                    optimize etmek için çerezler kullanıyoruz. Çerezleri kabul
                    ederek, site performansını artırmamıza ve size daha iyi bir
                    kullanıcı deneyimi sunmamıza yardımcı olursunuz.
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row md:flex-col gap-2 md:gap-3 w-full md:w-auto shrink-0">
                  <Button
                    onClick={handleAccept}
                    className="flex-1 md:flex-none bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-4 md:px-6 py-2.5 md:py-3 text-sm md:text-base rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                  >
                    Kabul Et
                  </Button>
                  <Button
                    onClick={handleReject}
                    variant="outline"
                    className="flex-1 md:flex-none border-2 border-gray-300 hover:border-gray-400 text-gray-700 font-semibold px-4 md:px-6 py-2.5 md:py-3 text-sm md:text-base rounded-xl transition-all duration-300 hover:bg-gray-50"
                  >
                    Reddet
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;
