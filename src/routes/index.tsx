import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, ArrowDown, ArrowRight, BicepsFlexed, Building2, CalendarDays, Check, Dumbbell, HeartPulse, MapPin, Star, Timer, Trophy, Users, Zap } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { PageFrame } from "@/components/gym/SiteChrome";
import heroImage from "@/assets/gym-hero.jpg";
import strengthImage from "@/assets/gym-strength-modest.jpg";
import conditioningImage from "@/assets/gym-conditioning.jpg";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "The Muscles Studio | Train With Purpose" },
    { name: "description", content: "Premium gym in Mehmoodabad, Karachi offering cardio, strength training, weight loss, muscle gain and group classes for men and women." },
    { property: "og:title", content: "The Muscles Studio | Train With Purpose" },
    { property: "og:description", content: "Premium training, certified coaches and advanced equipment for men and women in Karachi." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: HomePage,
});

const services = [
  { icon: Dumbbell, number: "01", title: "Strength Training", text: "Progressive programs built around technique, power, and sustainable results." },
  { icon: Activity, number: "02", title: "Conditioning", text: "High-energy sessions that build speed, endurance, and total-body capacity." },
  { icon: Users, number: "03", title: "Personal Coaching", text: "Certified male and female trainers provide focused guidance and accountability." },
  { icon: HeartPulse, number: "04", title: "Group Fitness", text: "Zumba, Yoga and Aerobics sessions that bring energy, mobility and community." },
];

const plans = [
  { name: "Starter", price: "29", note: "Train on your schedule", items: ["Gym floor access", "2 group classes", "Fitness assessment"] },
  { name: "Performance", price: "59", note: "Our most complete plan", items: ["Unlimited gym access", "Unlimited group classes", "Monthly coaching check-in"], featured: true },
  { name: "Elite", price: "99", note: "Maximum personal attention", items: ["Everything in Performance", "4 personal sessions", "Priority class booking"] },
];

function HomePage() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.from("[data-hero]", { y: 70, opacity: 0, duration: 1, stagger: .12, ease: "power3.out" });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((item) => gsap.from(item, { y: 55, opacity: 0, duration: .8, ease: "power2.out", scrollTrigger: { trigger: item, start: "top 85%" } }));
      gsap.to("[data-hero-image]", { scale: 1.1, yPercent: 8, ease: "none", scrollTrigger: { trigger: "[data-hero-section]", start: "top top", end: "bottom top", scrub: true } });
    }, root);
    return () => context.revert();
  }, []);
  return <div ref={root}><PageFrame>
    <section data-hero-section className="relative flex min-h-[92svh] items-end overflow-hidden pt-20">
      <img data-hero-image src={heroImage} width={1920} height={1080} alt="Athletes training inside The Muscles Studio" className="absolute inset-0 size-full object-cover" />
      <div className="hero-shade absolute inset-0" />
      <div className="relative mx-auto grid w-full max-w-7xl gap-8 px-5 pb-14 pt-32 lg:grid-cols-[1fr_280px] lg:px-8 lg:pb-20">
        <div><p data-hero className="section-kicker mb-5 text-xs font-bold uppercase tracking-[.25em] text-primary">Premium atmosphere. Powerful results.</p><h1 data-hero className="max-w-4xl font-display text-6xl font-black uppercase leading-[.82] sm:text-8xl lg:text-[8.4rem]">Train hard.<br/><span className="text-primary">Live strong.</span></h1><p data-hero className="mt-7 max-w-xl text-base leading-7 text-foreground/75 sm:text-lg">Advanced equipment, certified coaching, and an inclusive training community for men and women in Karachi.</p><div data-hero className="mt-8 flex flex-wrap gap-3"><Button asChild size="lg" className="h-13 rounded-none px-8 font-bold uppercase"><a href="#membership">Start training <ArrowRight /></a></Button><Button asChild size="lg" variant="outline" className="h-13 rounded-none px-8 font-bold uppercase"><a href="#services">Explore services</a></Button></div></div>
        <div data-hero className="hidden self-end border-l border-primary pl-6 lg:block"><p className="text-5xl font-display font-black">6<span className="text-primary">AM</span></p><p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">Doors open. Excuses end.</p><ArrowDown className="mt-8 text-primary" /></div>
      </div>
    </section>

    <div className="overflow-hidden border-y border-border bg-primary py-4 text-primary-foreground"><div className="marquee-track flex font-display text-xl font-black uppercase">{Array.from({length: 8}).map((_, i) => <span key={i} className="flex items-center gap-8 pr-8">Strength <span>•</span> Focus <span>•</span> Progress <span>•</span> No Excuses <span>•</span></span>)}</div></div>

    <section id="services" className="industrial-grid px-5 py-24 lg:px-8 lg:py-36"><div className="mx-auto max-w-7xl"><div data-reveal className="mb-14 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="section-kicker text-xs font-bold uppercase tracking-[.25em] text-primary">Training for everyone</p><h2 className="mt-4 font-display text-5xl font-black uppercase sm:text-7xl">Built to perform</h2></div><p className="max-w-md text-sm leading-7 text-muted-foreground">Clear programming, dedicated equipment, and qualified coaches for every stage of your fitness journey.</p></div><div className="grid border-l border-t border-border md:grid-cols-2 lg:grid-cols-4">{services.map(({icon: Icon, ...service}) => <article data-reveal key={service.title} className="group min-h-80 border-b border-r border-border bg-background/80 p-7 transition-colors hover:bg-card"><div className="flex items-start justify-between"><Icon className="size-9 text-primary"/><span className="font-display text-3xl font-black text-border">{service.number}</span></div><h3 className="mt-20 font-display text-2xl font-bold uppercase">{service.title}</h3><p className="mt-4 text-sm leading-6 text-muted-foreground">{service.text}</p></article>)}</div></div></section>

    <section className="grid lg:grid-cols-2"><div className="relative min-h-[540px] overflow-hidden"><img src={strengthImage} loading="lazy" width={1024} height={1280} alt="Strength training session" className="absolute inset-0 size-full object-cover transition-transform duration-700 hover:scale-105"/><div className="absolute bottom-0 left-0 bg-primary p-6 text-primary-foreground"><BicepsFlexed className="mb-3"/><p className="font-display text-3xl font-black uppercase">Own the weight</p></div></div><div className="flex items-center bg-foreground px-6 py-20 text-background sm:px-14 lg:px-20"><div data-reveal><p className="section-kicker text-xs font-bold uppercase tracking-[.25em] text-primary">The studio standard</p><h2 className="mt-5 font-display text-5xl font-black uppercase leading-none sm:text-7xl">Results are<br/>earned here.</h2><p className="mt-7 max-w-lg text-base leading-8 text-background/65">Every session has intent. Our coaches combine proven programming, proper movement, and consistent support so your effort turns into visible progress.</p><div className="mt-10 grid grid-cols-3 border-y border-background/20 py-6"><Stat value="12+" label="Coaches"/><Stat value="40" label="Classes weekly"/><Stat value="24/7" label="Member access"/></div><Button asChild className="mt-9 rounded-none"><Link to="/about">Meet the team <ArrowRight /></Link></Button></div></div></section>

    <section className="border-y border-border px-5 py-24 lg:px-8 lg:py-32"><div className="mx-auto max-w-7xl"><div data-reveal className="mb-12"><p className="section-kicker text-xs font-bold uppercase tracking-[.25em] text-primary">Inside the studio</p><h2 className="mt-4 font-display text-5xl font-black uppercase sm:text-7xl">Everything you need.</h2></div><div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">{[
      {icon:Dumbbell,title:"Strength floor",text:"Pin-loaded strength machines, cable crossover stations and complete dumbbell racks."},
      {icon:Zap,title:"Advanced cardio",text:"Modern cardio equipment for endurance, fat loss and everyday conditioning."},
      {icon:Users,title:"Group classes",text:"Energetic Zumba, Yoga and Aerobics sessions led by certified trainers."},
      {icon:Building2,title:"Premium space",text:"Wall mirrors, focused training zones and a polished environment built for progress."},
    ].map(({icon:Icon,title,text})=><article data-reveal key={title} className="bg-card p-8"><Icon className="size-9 text-primary"/><h3 className="mt-10 font-display text-2xl font-bold uppercase">{title}</h3><p className="mt-4 text-sm leading-7 text-muted-foreground">{text}</p></article>)}</div></div></section>

    <section className="industrial-grid px-5 py-24 lg:px-8 lg:py-32"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center"><div data-reveal><Trophy className="size-11 text-primary"/><p className="mt-7 text-xs font-bold uppercase tracking-[.25em] text-primary">Studio challenges</p><h2 className="mt-4 font-display text-5xl font-black uppercase leading-none sm:text-7xl">Test your limits.</h2><p className="mt-6 max-w-md leading-8 text-muted-foreground">Stay motivated through structured challenges that turn consistency into visible progress.</p><Button asChild className="mt-8 rounded-none"><Link to="/courses">Explore programs <ArrowRight/></Link></Button></div><div className="grid gap-4 sm:grid-cols-2"><article data-reveal className="border border-primary bg-primary p-8 text-primary-foreground"><p className="text-xs font-bold uppercase tracking-widest">Transformation</p><h3 className="mt-8 font-display text-4xl font-black uppercase">46 Days Challenge</h3><p className="mt-2 font-display text-xl font-bold uppercase">Mitti se Mahal Tak</p><p className="mt-6 text-sm leading-7 text-primary-foreground/75">A focused journey combining training, accountability and disciplined progression.</p></article><article data-reveal className="border border-border bg-card p-8"><p className="text-xs font-bold uppercase tracking-widest text-primary">CrossFit style</p><h3 className="mt-8 font-display text-4xl font-black uppercase">Cindy AMRAP</h3><p className="mt-2 font-display text-xl font-bold uppercase">20-minute challenge</p><p className="mt-6 text-sm leading-7 text-muted-foreground">A fast, repeatable test of endurance, bodyweight strength and pace.</p></article></div></div></section>

    <section className="grid border-y border-border lg:grid-cols-2"><div className="bg-primary px-6 py-20 text-primary-foreground sm:px-14 lg:px-20"><div data-reveal><Star className="size-10"/><p className="mt-8 text-xs font-bold uppercase tracking-[.25em]">Member feedback</p><p className="mt-4 font-display text-8xl font-black">4.5</p><p className="mt-2 text-sm font-bold uppercase tracking-widest">46 Google reviews</p><blockquote className="mt-10 max-w-xl font-display text-3xl font-bold uppercase leading-tight">“Premium atmosphere. Powerful results. Pure excellence.”</blockquote></div></div><div className="px-6 py-20 sm:px-14 lg:px-20"><div data-reveal><MapPin className="size-10 text-primary"/><p className="mt-8 text-xs font-bold uppercase tracking-[.25em] text-primary">Find your studio</p><h2 className="mt-4 font-display text-5xl font-black uppercase sm:text-6xl">Karachi locations</h2><div className="mt-8 space-y-6"><div className="border-l-2 border-primary pl-5"><p className="font-bold uppercase">Main branch</p><p className="mt-2 text-sm leading-6 text-muted-foreground">Mehmoodabad #2, Main Road, near Baig Sons Super Store</p></div><div className="border-l-2 border-border pl-5"><p className="font-bold uppercase">Upcoming expansion</p><p className="mt-2 text-sm leading-6 text-muted-foreground">Shaheed-e-Millat Road, under By-Pass</p></div></div><p className="mt-8 text-sm leading-7 text-muted-foreground">Associated network: Pro Fit Gym, North Nazimabad Block A, and Fit & Flex, Jamshed Road.</p></div></div></section>

    <section id="membership" className="px-5 py-24 lg:px-8 lg:py-36"><div className="mx-auto max-w-7xl"><div data-reveal className="text-center"><p className="text-xs font-bold uppercase tracking-[.25em] text-primary">Membership</p><h2 className="mt-4 font-display text-5xl font-black uppercase sm:text-7xl">Choose your pace</h2><p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-muted-foreground">Simple demo plans with no hidden fees. Replace these details with your real packages later.</p></div><div className="mt-14 grid gap-5 lg:grid-cols-3">{plans.map((plan) => <article data-reveal key={plan.name} className={`relative border p-7 ${plan.featured ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>{plan.featured && <span className="absolute right-0 top-0 bg-foreground px-4 py-2 text-xs font-bold uppercase text-background">Most popular</span>}<p className="text-sm font-bold uppercase tracking-widest">{plan.name}</p><p className="mt-7 flex items-end font-display text-7xl font-black"><span className="mb-2 text-2xl">$</span>{plan.price}<span className="mb-3 ml-2 font-sans text-xs font-medium">/ month</span></p><p className={`mt-2 text-sm ${plan.featured ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{plan.note}</p><div className={`my-7 border-t ${plan.featured ? "border-primary-foreground/25" : "border-border"}`}/><ul className="space-y-4">{plan.items.map((item) => <li key={item} className="flex items-center gap-3 text-sm"><Check size={17}/>{item}</li>)}</ul><Button variant={plan.featured ? "secondary" : "default"} className="mt-9 h-12 w-full rounded-none font-bold uppercase">Choose plan</Button></article>)}</div></div></section>

    <section className="grid border-t border-border lg:grid-cols-[.9fr_1.1fr]"><div className="flex items-center px-6 py-20 sm:px-14 lg:px-20"><div data-reveal><CalendarDays className="mb-6 size-10 text-primary"/><p className="section-kicker text-xs font-bold uppercase tracking-[.25em] text-primary">Your first move</p><h2 className="mt-5 font-display text-5xl font-black uppercase leading-none sm:text-7xl">Show up.<br/>We handle the rest.</h2><p className="mt-6 max-w-md leading-7 text-muted-foreground">Book a studio tour, meet a coach, and see where your next chapter starts.</p><Button className="mt-8 h-12 rounded-none px-8 font-bold uppercase">Book a free tour <ArrowRight/></Button></div></div><div className="relative min-h-[460px]"><img src={conditioningImage} loading="lazy" width={1024} height={1280} alt="Conditioning workout with battle ropes" className="absolute inset-0 size-full object-cover"/><div className="absolute right-5 top-5 flex items-center gap-3 bg-background/90 p-4 backdrop-blur"><Timer className="text-primary"/><div><p className="text-xs uppercase text-muted-foreground">Next class</p><p className="font-bold">Conditioning · 6:30 PM</p></div></div></div></section>
  </PageFrame></div>;
}

function Stat({ value, label }: { value: string; label: string }) { return <div><p className="font-display text-3xl font-black text-primary sm:text-4xl">{value}</p><p className="mt-1 text-xs uppercase text-background/55">{label}</p></div>; }