"use client";

import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Globe, ShieldCheck, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import BlurText from "../../../components/BlurText"
export const Features = () => {
  const features = [
    {
      title: "Official Sources Only",
      description: "Answers are derived strictly from official government websites and university portals. No hallucinations.",
      icon: <ShieldCheck size={28} className="text-primary" />,
    },
    {
      title: "Multi-Country Support",
      description: "Comprehensive data for USA, UK, Canada, Australia, and more popular study destinations.",
      icon: <Globe size={28} className="text-blue-400" />,
    },
    {
      title: "RAG Powered",
      description: "Retrieval-Augmented Generation ensures your questions are answered with the latest available data.",
      icon: <Sparkles size={28} className="text-amber-400" />,
    },
    {
      title: "Document Analysis",
      description: "Upload your offer letters or visa documents for instant analysis and explanation.",
      icon: <BookOpen size={28} className="text-emerald-400" />,
    },
  ];
  const steps = [
    {
      title: "Ask in plain language",
      description: "Type a question about admissions, visas, or scholarships - just like you would ask a mentor.",
    },
    {
      title: "We retrieve verified sources",
      description: "The assistant fetches relevant official pages and university portals before drafting a response.",
    },
    {
      title: "Get a clear, cited answer",
      description: "You receive a focused summary with the sources attached for confidence and transparency.",
    },
  ];

  const handleAnimationComplete = () => {
  console.log('Animation completed!');
};

return (
    <section className="py-24 relative overflow-hidden bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_0%,rgba(99,102,241,0.16),transparent_60%)]" />
      <div className="absolute inset-0 opacity-15 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="absolute -top-32 right-[-10%] h-96 w-96 rounded-full bg-indigo-500/20 blur-[140px]" />
      <div className="absolute bottom-[-20%] left-[-10%] h-96 w-96 rounded-full bg-cyan-500/20 blur-[140px]" />

      <div className="container px-4 md:px-6 mx-auto relative z-10">
        <div className="text-center mb-14 space-y-4">
          <h2 className="text-3xl font-bold text-white">
       <BlurText
  text="Why use this Assistant?"
  delay={150}
  animateBy="words"
  direction="top"
  animationFrom={{
    opacity: 0,
    filter: "blur(10px)",
    y: -10,
  }}
  animationTo={{
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
  }}
  onAnimationComplete={handleAnimationComplete}
  className="text-5xl justify-center"
/>

          </h2>
          <p className="text-gray-300/80 max-w-2xl mx-auto text-base md:text-lg">
            Navigate higher studies with confidence. We keep every response focused, source-backed, and easy to trust.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative"
            >
              <Card className="relative h-full border border-white/10 bg-white/[0.03] backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:-translate-y-1 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.8)]">
                <CardHeader className="pb-2 pt-6 px-6 flex-col items-start space-y-4">
                  <div className="flex items-center justify-center h-11 w-11 rounded-xl bg-white/5 border border-white/10">
                    {feature.icon}
                  </div>
                  <h4 className="font-semibold text-lg text-white">
                    {feature.title}
                  </h4>
                </CardHeader>
                <CardContent className="px-6 pb-6">
                  <p className="text-gray-300/80 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-[1.05fr_1.4fr] gap-8 items-center">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur">
            <p className="text-xs uppercase tracking-[0.2em] text-white/50 mb-4">Built for clarity</p>
            <h3 className="text-2xl md:text-3xl font-semibold text-white mb-4">
              A premium guidance layer for complex international decisions.
            </h3>
            <p className="text-gray-300/80 mb-6">
              From visa timelines to scholarship eligibility, we bring official information into one calm, credible workflow.
            </p>
            <div className="flex flex-col gap-3 text-sm text-gray-200/90">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-300" />
                Verified citations for every answer
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-300" />
                Designed for admissions, visas, and scholarships
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-300" />
                Clear summaries with source links
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-white/20 transition-colors"
              >
                <div className="text-[11px] font-semibold tracking-[0.25em] text-white/50 mb-3">
                  STEP {index + 1}
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">{step.title}</h4>
                <p className="text-sm text-gray-300/80">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-[28px] border border-white/10 bg-white/[0.03] p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-semibold text-white mb-2">
              Ready to map your next step abroad?
            </h3>
            <p className="text-gray-300/80">
              Ask a question and get a verified, confident answer in seconds.
            </p>
          </div>
          <Button asChild size="lg" className="rounded-xl px-8">
            <Link href="/chat">
              Ask the Assistant <ArrowRight size={18} className="ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
