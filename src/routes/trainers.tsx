import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, Clock } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { PageFrame, PageHero } from "@/components/gym/SiteChrome";
import strengthImage from "@/assets/gym-strength.jpg";
import conditioningImage from "@/assets/gym-conditioning.jpg";
import heroImage from "@/assets/gym-hero.jpg";

export const Route = createFileRoute("/trainers")({
  head: () => ({
    meta: [
      { title: "Our Trainers | The Muscles Studio" },
      { name: "description", content: "Meet The Muscles Studio’s certified male and female trainers across strength, conditioning, mobility, and group fitness." },
      { property: "og:title", content: "Our Trainers | The Muscles Studio" },
      { property: "og:description", content: "Certified coaches who program, correct and push you every session." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/trainers" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/trainers" }],
  }),
  component: TrainersPage,
});

const trainers = [
  { name: "Head Strength Coach", speciality: "Powerlifting & barbell technique", years: "10 years", image: strengthImage, cert: "Level 3 Strength Certified" },
  { name: "Conditioning Coach", speciality: "HIIT, endurance & athletic prep", years: "7 years", image: conditioningImage, cert: "Certified Conditioning Specialist" },
  { name: "Mobility Coach", speciality: "Movement screening & recovery", years: "6 years", image: heroImage, cert: "Corrective Exercise Certified" },
];

function TrainersPage() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((item) => gsap.from(item, { y: 55, opacity: 0, duration: .8, ease: "power2.out", scrollTrigger: { trigger: item, start: "top 88%" } }));
    }, root);
    return () => context.revert();
  }, []);
  return <div ref={root}><PageFrame>
    <PageHero kicker="Certified coaching team" title="Coaches who" highlight="pay attention." text="Male and female trainers support strength, cardio, group classes, mobility, weight loss, and muscle gain goals." />
    <section className="px-5 pb-24 lg:px-8 lg:pb-32"><div className="mx-auto grid max-w-7xl gap-px bg-border lg:grid-cols-3">
      {trainers.map((trainer) => (
        <article data-reveal key={trainer.name} className="group bg-card">
          <div className="relative h-80 overflow-hidden"><img src={trainer.image} loading="lazy" alt={trainer.name} className="size-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
          <div className="p-7">
            <h2 className="font-display text-2xl font-bold uppercase">{trainer.name}</h2>
            <p className="mt-2 text-sm text-primary">{trainer.speciality}</p>
            <div className="mt-5 grid gap-3 border-t border-border pt-5 text-sm text-muted-foreground">
              <p className="flex items-center gap-2"><Clock size={16} className="text-primary" />{trainer.years} coaching experience</p>
              <p className="flex items-center gap-2"><Award size={16} className="text-primary" />{trainer.cert}</p>
            </div>
            <Button asChild className="mt-7 w-full rounded-none font-bold uppercase"><Link to="/contact">Book a session <ArrowRight /></Link></Button>
          </div>
        </article>
      ))}
    </div></section>
  </PageFrame></div>;
}
