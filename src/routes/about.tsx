import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Dumbbell, HeartPulse, Target, Users } from "lucide-react";
import { PageFrame } from "@/components/gym/SiteChrome";
import { Button } from "@/components/ui/button";
import strengthImage from "@/assets/gym-strength.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About The Muscles Studio | Our Team & Philosophy" },
      { name: "description", content: "Learn about The Muscles Studio — a focused men’s gym, its training philosophy, values, and coaching team." },
      { property: "og:title", content: "About The Muscles Studio" },
      { property: "og:description", content: "The people, values and purpose behind The Muscles Studio." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const team = [
  { icon: Dumbbell, role: "Founder & Head Coach", name: "Studio Founder", text: "Leads programming and coaching standards across the studio. Final name and story can be added later." },
  { icon: Users, role: "Studio Manager", name: "Operations Lead", text: "Handles memberships, schedules and everything that keeps the floor running smoothly." },
  { icon: HeartPulse, role: "Nutrition Coach", name: "Nutrition Specialist", text: "Supports members with simple, sustainable eating plans built around their training." },
];

function AboutPage() {
  return <PageFrame>
    <section className="industrial-grid px-5 pb-20 pt-40 lg:px-8 lg:pb-28"><div className="mx-auto max-w-7xl"><p className="section-kicker text-xs font-bold uppercase tracking-[.25em] text-primary">Behind the studio</p><h1 className="mt-5 max-w-5xl font-display text-6xl font-black uppercase leading-[.9] sm:text-8xl lg:text-9xl">Purpose over <span className="text-primary">hype.</span></h1><p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">The Muscles Studio is a focused men’s training space where strong coaching, smart programming, and real community come first.</p></div></section>
    <section className="grid border-y border-border lg:grid-cols-2"><div className="relative min-h-[560px]"><img src={strengthImage} width={1024} height={1280} alt="Man training with a barbell" className="absolute inset-0 size-full object-cover" /></div><div className="flex items-center px-6 py-20 sm:px-14 lg:px-20"><div><Target className="size-10 text-primary" /><p className="mt-8 text-xs font-bold uppercase tracking-[.25em] text-primary">Our philosophy</p><h2 className="mt-4 font-display text-5xl font-black uppercase sm:text-7xl">Strong is built.</h2><p className="mt-6 max-w-xl leading-8 text-muted-foreground">We believe progress should feel clear. Every member deserves a thoughtful plan, excellent equipment and coaches who care about the details.</p><div className="mt-8 border-l-2 border-primary pl-5 font-display text-2xl font-bold uppercase">Consistency turns effort into strength.</div></div></div></section>
    <section className="px-5 py-24 lg:px-8 lg:py-32"><div className="mx-auto max-w-7xl">
      <div className="mb-12"><p className="section-kicker text-xs font-bold uppercase tracking-[.25em] text-primary">People behind it</p><h2 className="mt-4 font-display text-5xl font-black uppercase sm:text-7xl">Meet the team</h2></div>
      <div className="grid gap-px bg-border lg:grid-cols-3">{team.map(({ icon: Icon, ...member }) => (
        <article key={member.role} className="bg-card p-8 sm:p-10">
          <span className="grid size-14 place-items-center bg-primary text-primary-foreground"><Icon /></span>
          <p className="mt-14 text-xs font-bold uppercase tracking-widest text-primary">{member.role}</p>
          <h3 className="mt-3 font-display text-3xl font-black uppercase">{member.name}</h3>
          <p className="mt-5 leading-7 text-muted-foreground">{member.text}</p>
        </article>
      ))}</div>
      <Button asChild className="mt-12 h-12 rounded-none px-8 font-bold uppercase"><Link to="/contact">Talk to the team <ArrowRight /></Link></Button>
    </div></section>
  </PageFrame>;
}
