"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { business } from "@/lib/data";

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 -mx-4 mb-5 flex items-center justify-between border-b border-forest/10 bg-cream/80 px-4 py-3 backdrop-blur-md"
    >
      <a href="#menu" className="flex items-center gap-2">
        <Image src="/chillop-logo.png" alt="Chillop" width={1200} height={532} className="h-8 w-auto" priority />
      </a>
      <nav className="flex items-center gap-1 text-xs font-semibold">
        <a href="#menu" className="rounded-full px-3 py-1.5 text-forest hover:bg-sand">Menu</a>
        <a href="#contact" className="rounded-full bg-forest px-3 py-1.5 text-cream">Contact</a>
      </nav>
      <span className="sr-only">
        {business.name}, {business.location}
      </span>
    </motion.header>
  );
}
