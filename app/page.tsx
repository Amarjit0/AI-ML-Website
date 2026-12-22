import { FinalCta } from "@/components/sections/final-cta";
import { Comparison } from "@/components/sections/home/comparison";
import { Engagements } from "@/components/sections/home/engagements";
import { Faq } from "@/components/sections/home/faq";
import { Hero } from "@/components/sections/home/hero";
import { Process } from "@/components/sections/home/process";
import { Proof } from "@/components/sections/home/proof";
import { ServicesBento } from "@/components/sections/home/services-bento";
import { ServicesMarquee } from "@/components/sections/home/services-marquee";

/*
 * Kept short on purpose, one job per section: what we do, who for, what we
 * build, what changes, how it runs, proof, what it costs, questions, first step.
 * Each example appears once. See .scratch/website/redesign-decision.md.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesMarquee />
      <ServicesBento />
      <Comparison />
      <Process />
      <Proof />
      <Engagements />
      <Faq />
      <FinalCta />
    </>
  );
}
