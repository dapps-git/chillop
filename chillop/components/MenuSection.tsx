"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, ImageIcon, List, Minus, Plus, X } from "lucide-react";
import { menu, type MenuSection as Section } from "@/lib/data";

type View = "card" | "list";

export default function MenuSection() {
  const [active, setActive] = useState<Section["id"]>("food");
  const [view, setView] = useState<View>("card");
  const [zoomSrc, setZoomSrc] = useState<string | null>(null);
  const section = menu.find((m) => m.id === active)!;

  return (
    <section id="menu" aria-labelledby="menu-title" className="relative scroll-mt-20">
      <div className="mb-4 flex items-end justify-between gap-3 px-1">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-leaf">Our Menu</p>
          <h2 id="menu-title" className="font-display text-3xl font-semibold italic text-forest">
            Fresh &amp; Chill
          </h2>
        </div>

        {/* view switch */}
        <div className="flex rounded-full bg-sand p-1 text-xs font-semibold text-forest/70 shadow-inner">
          {(
            [
              { id: "card", label: "Card", Icon: ImageIcon },
              { id: "list", label: "List", Icon: List },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setView(id)}
              className="relative flex items-center gap-1 rounded-full px-3 py-1.5"
              aria-pressed={view === id}
            >
              {view === id && (
                <motion.span
                  layoutId="view-pill"
                  className="absolute inset-0 rounded-full bg-white shadow"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                />
              )}
              <Icon className="relative h-3.5 w-3.5" />
              <span className={`relative ${view === id ? "text-forest" : ""}`}>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* section tabs */}
      <div className="mb-4 grid grid-cols-2 gap-2 rounded-2xl bg-forest p-1.5 shadow-lg shadow-forest/20">
        {menu.map((m) => (
          <button
            key={m.id}
            onClick={() => setActive(m.id)}
            className="relative rounded-xl px-3 py-2.5 text-sm font-semibold"
            aria-pressed={active === m.id}
          >
            {active === m.id && (
              <motion.span
                layoutId="section-pill"
                className="absolute inset-0 rounded-xl bg-sun"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className={`relative transition-colors ${active === m.id ? "text-forest-deep" : "text-cream/80"}`}>
              {m.id === "food" ? "🍔 " : "🍹 "}
              {m.label}
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {view === "card" ? (
          <motion.button
            key={`card-${active}`}
            type="button"
            onClick={() => setZoomSrc(section.image)}
            initial={{ opacity: 0, scale: 0.97, rotateX: 8 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="group relative block w-full overflow-hidden rounded-3xl border-4 border-white bg-white shadow-2xl shadow-forest/25"
            aria-label={`Open ${section.label} menu full screen`}
          >
            <Image
              src={section.image}
              alt={`Chillop ${section.label} menu`}
              width={768}
              height={1024}
              priority
              sizes="(max-width: 520px) 100vw, 480px"
              className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-forest/90 px-3 py-1.5 text-xs font-semibold text-cream backdrop-blur">
              <Expand className="h-3.5 w-3.5" /> Tap to zoom
            </span>
          </motion.button>
        ) : (
          <motion.div
            key={`list-${active}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="space-y-3"
          >
            {section.categories.map((cat, ci) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: ci * 0.05, duration: 0.4 }}
                className="overflow-hidden rounded-2xl border border-forest/10 bg-white/80 shadow-sm backdrop-blur"
              >
                <div className="flex items-center gap-2 bg-gradient-to-r from-forest to-leaf px-4 py-2.5">
                  <span className="text-lg">{cat.emoji}</span>
                  <h3 className="font-display text-lg font-semibold italic text-sun">{cat.title}</h3>
                </div>
                <ul className="divide-y divide-dashed divide-forest/10 px-4">
                  {cat.items.map((it) => (
                    <li key={it.name} className="flex items-center justify-between py-2 text-sm">
                      <span className="font-medium text-forest">{it.name}</span>
                      <span className="font-semibold text-leaf-dark">
                        {it.price ? `₹${it.price}` : <span className="text-xs text-forest/50">Ask us</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <Lightbox src={zoomSrc} onClose={() => setZoomSrc(null)} />
    </section>
  );
}

function Lightbox({ src, onClose }: { src: string | null; onClose: () => void }) {
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!src) return;
    setZoom(1);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [src, onClose]);

  return (
    <AnimatePresence>
      {src && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col bg-forest-deep/95 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Menu viewer"
        >
          <div className="flex items-center justify-between p-3 text-cream">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setZoom((z) => Math.max(1, z - 0.5))}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"
                aria-label="Zoom out"
              >
                <Minus className="h-5 w-5" />
              </button>
              <span className="w-12 text-center text-sm font-semibold">{Math.round(zoom * 100)}%</span>
              <button
                onClick={() => setZoom((z) => Math.min(3, z + 0.5))}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"
                aria-label="Zoom in"
              >
                <Plus className="h-5 w-5" />
              </button>
            </div>
            <button
              onClick={onClose}
              className="grid h-10 w-10 place-items-center rounded-full bg-sun text-forest-deep"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="no-scrollbar flex-1 overflow-auto" onDoubleClick={() => setZoom((z) => (z > 1 ? 1 : 2))}>
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className="mx-auto p-3 transition-[width] duration-300"
              style={{ width: `${100 * zoom}%`, maxWidth: zoom === 1 ? 720 : "none" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="Chillop menu" className="h-auto w-full rounded-xl shadow-2xl" />
            </motion.div>
          </div>
          <p className="pb-4 text-center text-xs text-cream/60">Pinch, double-tap or use + / − to zoom</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
