import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Code2, Dumbbell, Target } from "lucide-react";
import { PageFrame, SocialLinks } from "@/components/gym/SiteChrome";
import { Button } from "@/components/ui/button";
import strengthImage from "@/assets/gym-strength.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About | The Muscles Studio" },
    { name: "description", content: "Meet the founder and developer behind The Muscles Studio." },
    { property: "og:title", content: "About | The Muscles Studio" },
    { property: "og:description", content: "The people and purpose behind The Muscles Studio." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: AboutPage,
});

function AboutPage() {
  return <PageFrame>
    <section className="industrial-grid px-5 pb-20 pt-40 lg:px-8 lg:pb-28"><div className="mx-auto max-w-7xl"><p className="section-kicker text-xs font-bold uppercase tracking-[.25em] text-primary">Behind the studio</p><h1 className="mt-5 max-w-5xl font-display text-6xl font-black uppercase leading-[.9] sm:text-8xl lg:text-9xl">Purpose over <span className="text-primary">hype.</span></h1><p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">The Muscles Studio is imagined as a focused training space where strong coaching, smart programming, and real community come first.</p></div></section>
    <section className="grid border-y border-border lg:grid-cols-2"><div className="relative min-h-[560px]"><img src={strengthImage} width={1024} height={1280} alt="Athlete training with a barbell" className="absolute inset-0 size-full object-cover"/></div><div className="flex items-center px-6 py-20 sm:px-14 lg:px-20"><div><Target className="size-10 text-primary"/><p className="mt-8 text-xs font-bold uppercase tracking-[.25em] text-primary">Our philosophy</p><h2 className="mt-4 font-display text-5xl font-black uppercase sm:text-7xl">Strong is built.</h2><p className="mt-6 max-w-xl leading-8 text-muted-foreground">We believe progress should feel clear. Every member deserves a thoughtful plan, excellent equipment, and coaches who care about the details.</p><div className="mt-8 border-l-2 border-primary pl-5 font-display text-2xl font-bold uppercase">Consistency turns effort into strength.</div></div></div></section>
    <section className="px-5 py-24 lg:px-8 lg:py-32"><div className="mx-auto max-w-7xl"><div className="mb-12"><p className="section-kicker text-xs font-bold uppercase tracking-[.25em] text-primary">People behind it</p><h2 className="mt-4 font-display text-5xl font-black uppercase sm:text-7xl">Meet the team</h2></div><div className="grid gap-px bg-border lg:grid-cols-2"><article className="bg-card p-8 sm:p-12"><span className="grid size-14 place-items-center bg-primary text-primary-foreground"><Dumbbell/></span><p className="mt-16 text-xs font-bold uppercase tracking-widest text-primary">Founder</p><h3 className="mt-3 font-display text-4xl font-black uppercase">Studio Founder</h3><p className="mt-5 max-w-lg leading-7 text-muted-foreground">Founder name, story, certifications, and personal fitness philosophy can be placed here when the final details are ready.</p><Button className="mt-8 rounded-none">Founder profile <ArrowRight/></Button></article><article className="bg-card p-8 sm:p-12"><span className="grid size-14 place-items-center bg-secondary text-primary"><Code2/></span><p className="mt-16 text-xs font-bold uppercase tracking-widest text-primary">Developer</p><h3 className="mt-3 font-display text-4xl font-black uppercase">Azka Azeem</h3><p className="mt-5 max-w-lg leading-7 text-muted-foreground">Frontend developer behind this digital experience. Portfolio work and code are available through the links below.</p><div className="mt-8"><SocialLinks /></div><a href="mailto:azkaazeem804@gmail.com" className="mt-6 block text-sm font-semibold text-primary">azkaazeem804@gmail.com</a></article></div></div></section>
  </PageFrame>;
}