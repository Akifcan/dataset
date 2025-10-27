import { motion } from "framer-motion";
import { Card } from "./ui/card";
import { Truck, RefreshCw, Shield } from "lucide-react";

const cards = [
  {
    icon: Truck,
    title: "Ücretsiz Kargo",
    subtitle: "500 TL üzeri",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    icon: RefreshCw,
    title: "Kolay İade",
    subtitle: "14 gün içinde",
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    icon: Shield,
    title: "Orijinal Ürün",
    subtitle: "%100 garantili",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
];

export default function QuickInfoCards() {
  return (
    <div className="grid grid-cols-3 gap-4 pt-4">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
            whileHover={{ y: -5, scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <Card className="p-5 text-center shadow-md hover:shadow-xl transition-shadow">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 1.2 + index * 0.1, type: "spring", stiffness: 200 }}
                className={`${card.bgColor} w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3`}
              >
                <Icon className={`w-6 h-6 ${card.color}`} />
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3 + index * 0.1 }}
                className="text-sm font-semibold mb-1"
              >
                {card.title}
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4 + index * 0.1 }}
                className="text-xs text-gray-600"
              >
                {card.subtitle}
              </motion.p>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
