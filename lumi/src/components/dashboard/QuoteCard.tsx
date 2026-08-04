"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { getQuoteForDate } from "@/data/quotes";

export function QuoteCard() {
  const quote = getQuoteForDate(new Date());

  return (
    <Card className="relative overflow-hidden bg-gradient-to-br from-lavender-100 via-blush-50 to-mint-50">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-start gap-3"
      >
        <div className="mt-1 rounded-full bg-white/70 p-2 text-lavender-500">
          <Sparkles size={18} />
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-lavender-500">Frase del día</p>
          <p className="mt-1 font-display text-lg leading-snug text-gray-700">“{quote.text}”</p>
        </div>
      </motion.div>
      <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-blush-200/40 blur-xl" />
    </Card>
  );
}
