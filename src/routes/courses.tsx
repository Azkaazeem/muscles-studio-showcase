import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, ArrowRight, Dumbbell, Flame, HeartPulse, Timer } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { PageFrame, PageHero } from "@/components/gym/SiteChrome";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses & Programs | The Muscles Studio" },
      { name: "description", content: "Strength, cardio, weight loss, muscle gain, Zumba, Yoga, Aerobics and challenges at The Muscles Studio." },
      { property: "og:title", content: "Courses & Programs | The Muscles Studio" },
      { property: "og:description", content: "Structured gym programs for strength, conditioning, fat loss and mobility." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/courses" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/courses" }],
  }),
  component: CoursesPage,
});

const courses = [
  { icon: Dumbbell, title: "Foundation Strength", level: "Beginner", weeks: "8 weeks", days: "3 days / week", text: "Learn the main lifts with clean technique and build a strong base." },
  { icon: Activity, title: "Power & Performance", level: "Advanced", weeks: "12 weeks", days: "4 days / week", text: "Heavy compound training focused on measurable strength gains." },
  { icon: Flame, title: "Fat Loss Conditioning", level: "All levels", weeks: "6 weeks", days: "4 days / week", text: "High-energy circuits that build endurance while cutting body fat." },
  { icon: HeartPulse, title: "Mobility & Recovery", level: "All levels", weeks: "4 weeks", days: "2 days / week", text: "Improve range of motion, reduce stiffness and train pain-free." },
  { icon: Timer, title: "Early Bird HIIT", level: "Intermediate", weeks: "6 weeks", days: "3 days / week", text: "Short, sharp 6 AM sessions designed around a busy schedule." },
  { icon: Dumbbell, title: "Personal Coaching Track", level: "Custom", weeks: "Ongoing", days: "Flexible", text: "One-to-one programming built completely around your goals." },
  { icon: Activity, title: "Zumba, Yoga & Aerobics", level: "All levels", weeks: "Ongoing", days: "Scheduled", text: "Coach-led group classes for movement, energy, flexibility, and fitness." },
  { icon: Flame, title: "46 Days Challenge", level: "Challenge", weeks: "46 days", days: "Structured", text: "Mitti se Mahal Tak — a focused transformation challenge with coaching and accountability." },
  { icon: Timer, title: "Cindy AMRAP", level: "Intermediate", weeks: "20 minutes", days: "Challenge", text: "A CrossFit-style AMRAP workout that tests pace, endurance, and consistency." },
];

function CoursesPage() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((item) => gsap.from(item, { y: 50, opacity: 0, duration: .7, ease: "power2.out", scrollTrigger: { trigger: item, start: "top 88%" } }));
    }, root);
    return () => context.revert();
  }, []);
  return <div ref={root}><PageFrame>
    <PageHero kicker="Programs & classes" title="Train with a" highlight="plan." text="Programs for men and women, with clear structure and certified coaches who keep you accountable." />
    <section className="px-5 pb-24 lg:px-8 lg:pb-32"><div className="mx-auto max-w-7xl grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
      {courses.map(({ icon: Icon, ...course }) => (
        <article data-reveal key={course.title} className="bg-card p-8 transition-colors hover:bg-secondary">
          <Icon className="size-9 text-primary" />
          <h2 className="mt-10 font-display text-2xl font-bold uppercase">{course.title}</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{course.text}</p>
          <dl className="mt-6 grid grid-cols-3 gap-2 border-t border-border pt-5 text-xs uppercase tracking-wide">
            <div><dt className="text-muted-foreground">Level</dt><dd className="mt-1 font-bold">{course.level}</dd></div>
            <div><dt className="text-muted-foreground">Length</dt><dd className="mt-1 font-bold">{course.weeks}</dd></div>
            <div><dt className="text-muted-foreground">Days</dt><dd className="mt-1 font-bold">{course.days}</dd></div>
          </dl>
          <Button asChild variant="secondary" className="mt-7 w-full rounded-none font-bold uppercase"><Link to="/contact">Enquire <ArrowRight /></Link></Button>
        </article>
      ))}
    </div></section>
  </PageFrame></div>;
}
