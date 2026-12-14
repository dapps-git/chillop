import Header from "@/components/Header";
import MenuSection from "@/components/MenuSection";
import ProfileCard from "@/components/ProfileCard";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { business } from "@/lib/data";

export default function Home() {
  return (
    <main className="mx-auto min-h-dvh w-full max-w-[520px] px-4 pb-10">
      <div className="rounded-b-[32px] bg-cream/70 px-4 pb-6 shadow-[0_20px_60px_-30px_rgba(11,61,34,0.35)] ring-1 ring-forest/5 backdrop-blur -mx-4 sm:mx-0 sm:mt-4 sm:rounded-[32px]">
        <Header />

        {/* 1. Menu first */}
        <MenuSection />

        <div className="my-8 flex items-center gap-3 text-sun">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-sun/60" />
          <span className="text-lg">🍊</span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-sun/60" />
        </div>

        {/* 2. Profile / contact card */}
        <ProfileCard />

        <footer className="mt-8 text-center text-xs text-forest/60">
          <div className="mb-3 flex items-center gap-3 text-sun">
            <span className="h-px flex-1 bg-forest/10" />✦<span className="h-px flex-1 bg-forest/10" />
          </div>
          © {new Date().getFullYear()} {business.name}, {business.location}. All rights reserved.
        </footer>
      </div>
      <FloatingWhatsApp />
    </main>
  );
}
