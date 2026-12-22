import { FinalCta } from "@/components/sections/final-cta";
import { Benefits } from "@/components/sections/home/benefits";
import { Engagements } from "@/components/sections/home/engagements";
import { Faq } from "@/components/sections/home/faq";
import { Hero } from "@/components/sections/home/hero";
import { Problem } from "@/components/sections/home/problem";
import { Process } from "@/components/sections/home/process";
import { SelectedWork } from "@/components/sections/home/selected-work";
import { ServicesBento } from "@/components/sections/home/services-bento";
import { ServicesMarquee } from "@/components/sections/home/services-marquee";

/*
 * Kept short on purpose: what we do, what it changes, how, proof, how to start.
 * Industries, Trust, Results and the testimonial live on the inner pages.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesMarquee />
      <Problem />
      <ServicesBento />
      <Benefits />
      <Process />
      <SelectedWork />
      <Engagements />
      <Faq />
      <FinalCta />
    </>
  );
}
