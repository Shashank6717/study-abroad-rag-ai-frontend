import { Navbar } from "@/app/components/layout/Navbar";
import { Hero } from "@/app/components/home/Hero";
import { Features } from "@/app/components/home/Features";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Features />

      <footer className="py-10 text-center text-sm border-t border-white/10 bg-black text-white/60">
        <p>(c) 2026 StudyAbroadAI. Built with RAG and care.</p>
      </footer>
    </main>
  );
}
