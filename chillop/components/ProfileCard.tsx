"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check, MapPin, Phone, Star, UserPlus } from "lucide-react";
import { useState } from "react";
import { business } from "@/lib/data";
import { GoogleIcon, InstagramIcon, WhatsAppIcon } from "./BrandIcons";
import Reveal from "./Reveal";

function buildVCard() {
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${business.name}`,
    `ORG:${business.name}`,
    `TEL;TYPE=CELL,VOICE:${business.phoneE164}`,
    `URL:${business.instagram}`,
    `ADR;TYPE=WORK:;;${business.location};Bekal;Kerala;;India`,
    `GEO:${business.lat};${business.lng}`,
    `NOTE:${business.tagline}`,
    "END:VCARD",
  ].join("\r\n");
}

export default function ProfileCard() {
  const [saved, setSaved] = useState(false);

  const saveContact = () => {
    const blob = new Blob([buildVCard()], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Chillop-Juicery-Cafe.vcf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const socials = [
    { href: business.whatsapp, label: "WhatsApp", icon: <WhatsAppIcon className="h-5 w-5 text-[#25D366]" /> },
    { href: business.call, label: "Call", icon: <Phone className="h-5 w-5 text-leaf" /> },
    { href: business.instagram, label: "Instagram", icon: <InstagramIcon className="h-5 w-5 text-[#E1306C]" /> },
    { href: business.directions, label: "Location", icon: <MapPin className="h-5 w-5 text-forest" /> },
  ];

  return (
    <section id="contact" aria-label="Contact Chillop" className="scroll-mt-20 space-y-3">
      {/* Hero */}
      <Reveal>
        <div className="relative overflow-hidden rounded-[28px] bg-forest p-4 shadow-2xl shadow-forest/30">
          {/* floating citrus glow */}
          <motion.div
            aria-hidden
            className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-sun/30 blur-3xl"
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden
            className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-leaf/50 blur-3xl"
            animate={{ scale: [1.1, 1, 1.1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative rounded-2xl bg-cream px-6 py-8">
            <span className="absolute left-3 top-3 grid h-8 w-8 place-items-center rounded-lg bg-forest text-sm">🍹</span>
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src="/chillop-logo.png"
                alt="Chillop logo"
                width={1200}
                height={532}
                className="mx-auto h-auto w-[85%]"
                priority
              />
            </motion.div>
            <p className="mt-2 text-center text-xs font-semibold uppercase tracking-[0.3em] text-forest/70">
              Juicery &amp; Café
            </p>
          </div>

          <p className="relative mt-4 text-center font-display text-xl italic text-cream">{business.tagline}</p>
          <div className="relative mt-3 flex justify-center">
            <span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-cream backdrop-blur">
              <span className="flex text-sun">
                {Array.from({ length: 5 }).map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ scale: 0, rotate: -90 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.08, type: "spring", stiffness: 400 }}
                  >
                    <Star className="h-3.5 w-3.5 fill-current" />
                  </motion.span>
                ))}
              </span>
              <MapPin className="h-3.5 w-3.5 text-sun" /> {business.location}
            </span>
          </div>
        </div>
      </Reveal>

      {/* Primary actions */}
      <Reveal delay={0.05} className="grid grid-cols-2 gap-3">
        <motion.a
          whileTap={{ scale: 0.96 }}
          whileHover={{ y: -2 }}
          href={business.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="shine flex items-center justify-center gap-2 rounded-2xl bg-leaf py-4 font-semibold text-white shadow-lg shadow-leaf/30"
        >
          <WhatsAppIcon /> WhatsApp
        </motion.a>
        <motion.a
          whileTap={{ scale: 0.96 }}
          whileHover={{ y: -2 }}
          href={business.call}
          className="flex items-center justify-center gap-2 rounded-2xl border-2 border-forest bg-cream py-4 font-semibold text-forest"
        >
          <Phone className="h-5 w-5" /> Call Now
        </motion.a>
      </Reveal>

      {/* Info rows */}
      <Reveal delay={0.1}>
        <div className="divide-y divide-forest/10 overflow-hidden rounded-2xl border border-forest/10 bg-sand/80">
          <InfoRow
            href={business.call}
            icon={<Phone className="h-4 w-4" />}
            label="Phone & WhatsApp"
            value={business.phoneDisplay}
          />
          <InfoRow
            href={business.instagram}
            external
            icon={<InstagramIcon className="h-4 w-4" />}
            label="Instagram"
            value={business.instagramHandle}
          />
        </div>
      </Reveal>

      {/* Tiles */}
      <Reveal delay={0.15} className="grid grid-cols-2 gap-3">
        <Tile
          href={business.directions}
          icon={<MapPin className="h-5 w-5 text-sun" />}
          small="Visit us"
          big="Directions"
        />
        <Tile href={business.rateUs} icon={<GoogleIcon className="h-5 w-5" />} small="Rate us on" big="Google" light />
      </Reveal>

      {/* Social row */}
      <Reveal delay={0.2} className="flex justify-center gap-3 py-1">
        {socials.map((s, i) => (
          <motion.a
            key={s.label}
            href={s.href}
            target={s.href.startsWith("tel:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={s.label}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 + i * 0.07, type: "spring", stiffness: 300 }}
            whileHover={{ y: -4, rotate: -6 }}
            whileTap={{ scale: 0.9 }}
            className="grid h-12 w-12 place-items-center rounded-full border border-forest/10 bg-white shadow-sm"
          >
            {s.icon}
          </motion.a>
        ))}
      </Reveal>

      {/* Save contact */}
      <Reveal delay={0.25}>
        <motion.button
          onClick={saveContact}
          whileTap={{ scale: 0.97 }}
          whileHover={{ y: -2 }}
          className="shine flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-forest via-leaf-dark to-forest py-4 font-semibold text-cream shadow-xl shadow-forest/30"
        >
          {saved ? <Check className="h-5 w-5 text-sun" /> : <UserPlus className="h-5 w-5" />}
          {saved ? "Contact saved" : "Save to Contacts"}
        </motion.button>
      </Reveal>
    </section>
  );
}

function InfoRow({
  href,
  icon,
  label,
  value,
  external,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  value: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-white/60"
    >
      <span className="grid h-10 w-10 place-items-center rounded-full bg-cream text-forest ring-1 ring-forest/10 transition-transform group-hover:scale-110">
        {icon}
      </span>
      <span>
        <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-forest/60">{label}</span>
        <span className="block font-semibold text-forest">{value}</span>
      </span>
    </a>
  );
}

function Tile({
  href,
  icon,
  small,
  big,
  light,
}: {
  href: string;
  icon: React.ReactNode;
  small: string;
  big: string;
  light?: boolean;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.96 }}
      className="flex items-center gap-3 rounded-2xl border border-forest/10 bg-cream p-3 shadow-sm"
    >
      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${light ? "bg-white ring-1 ring-forest/10" : "bg-forest"}`}>
        {icon}
      </span>
      <span>
        <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-forest/60">{small}</span>
        <span className="block font-semibold text-forest">{big}</span>
      </span>
    </motion.a>
  );
}
