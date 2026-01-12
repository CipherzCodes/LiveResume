"use client";

import { motion, AnimatePresence } from "framer-motion";

export default function SavedIndicator({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="
            fixed bottom-6 right-6 z-50
            rounded-full bg-white border border-border
            px-3 py-1 text-xs text-muted shadow-sm
          "
        >
          <span className="text-green-600 mr-1">✓</span>
          Saved
        </motion.div>
      )}
    </AnimatePresence>
  );
}
