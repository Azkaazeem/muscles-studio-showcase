import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { PageFrame, PageHero } from "@/components/gym/SiteChrome";
import { usePageMotion } from "@/hooks/use-page-motion";
import trainingImage from "@/assets/gym-men-training.jpg";
import conditioningImage from "@/assets/gym-conditioning.jpg";
import strengthImage from "@/assets/gym-strength-male.jpg";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Training Blog | The Muscles Studio" },
      { name: "description", content: "Training guides, recovery advice and nutrition basics from the coaches at The Muscles Studio." },
      { property: "og:title", content: "Training Blog | The Muscles Studio" },
      { property: "og:description", content: "Practical articles on strength, conditioning, recovery and nutrition." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/blog" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

const posts = [
  { title: "How to progress your lifts without burning out", category: "Strength", date: "Sep 12, 2026", image: strengthImage, text: "Small, repeatable jumps beat random heavy days. Here is how we structure progression." },
  { title: "A simple weekly conditioning template", category: "Conditioning", date: "Sep 04, 2026", image: conditioningImage, text: "Three sessions, clear intensity targets, and enough recovery to keep improving." },
  { title: "Recovery habits that actually matter", category: "Recovery", date: "Aug 26, 2026", image: trainingImage, text: "Sleep, protein, and easy movement do more than any supplement stack." },
];

function BlogPage() {
  const root = usePageMotion();
  return <div ref={root}><PageFrame>
    <PageHero kicker="Journal" title="Training" highlight="notes." text="Demo articles written by the coaching team. Replace the content with your own posts later." />
    <section className="px-5 pb-24 lg:px-8 lg:pb-32"><div data-stagger className="mx-auto grid max-w-7xl gap-px bg-border lg:grid-cols-3">
      {posts.map((post) => (
        <article key={post.title} className="group flex flex-col bg-card">
          <div className="relative h-56 overflow-hidden"><img data-parallax src={post.image} loading="lazy" width={1024} height={1280} alt={post.title} className="size-full object-cover" /><span className="absolute left-0 top-0 bg-primary px-3 py-1.5 text-xs font-bold uppercase text-primary-foreground">{post.category}</span></div>
          <div className="flex flex-1 flex-col p-7">
            <p className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground"><CalendarDays size={14} className="text-primary" />{post.date}</p>
            <h2 className="mt-4 font-display text-2xl font-bold uppercase leading-tight">{post.title}</h2>
            <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{post.text}</p>
            <p className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">Read article <ArrowUpRight size={15} /></p>
          </div>
        </article>
      ))}
    </div></section>
  </PageFrame></div>;
}
