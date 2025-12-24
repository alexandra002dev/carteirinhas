"use client";

import { motion } from "framer-motion";

export function DuoCard({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        type: "spring",
        damping: 12,
        stiffness: 100,
        delay: delay,
      }}
    >
      {children}
    </motion.div>
  );
}
