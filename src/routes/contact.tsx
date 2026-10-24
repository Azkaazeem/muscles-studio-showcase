import { createFileRoute } from "@tanstack/react-router";
import { Check, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { PageFrame, PageHero } from "@/components/gym/SiteChrome";
import { usePageMotion } from "@/hooks/use-page-motion";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact The Muscles Studio | Book a Free Tour" },
      { name: "description", content: "Contact The Muscles Studio in Mehmoodabad, Karachi for memberships, coaching, classes, WhatsApp and hiring." },
      { property: "og:title", content: "Contact The Muscles Studio" },
      { property: "og:description", content: "Book a free studio tour or ask about memberships and coaching." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const interests = ["Membership", "Personal coaching", "Group classes", "Studio tour"];
const fieldClass = "h-12 w-full border border-input bg-background px-4 text-sm outline-none transition-colors focus:border-primary";

function ContactPage() {
  const root = usePageMotion();
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };
  return <div ref={root}><PageFrame>
    <PageHero kicker="Get in touch" title="Start the" highlight="conversation." text="Fill the form and the studio team will reply with schedules, pricing and next steps." />
    <section className="px-5 pb-24 lg:px-8 lg:pb-32"><div className="mx-auto grid max-w-7xl gap-px bg-border lg:grid-cols-[1.2fr_.8fr]">
      <div data-reveal="left" className="bg-card p-7 sm:p-10">
        <h2 className="font-display text-3xl font-black uppercase">Send an enquiry</h2>
        {sent && <p className="mt-6 flex items-center gap-2 border border-primary bg-primary/10 p-4 text-sm font-semibold text-primary"><Check size={17} />Thanks! This is a demo form, so nothing is sent yet.</p>}
        <form onSubmit={submit} className="mt-7 grid gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-xs font-bold uppercase tracking-widest">Full name<input required name="name" autoComplete="name" className={fieldClass} placeholder="Your name" /></label>
            <label className="grid gap-2 text-xs font-bold uppercase tracking-widest">Email<input required type="email" name="email" autoComplete="email" className={fieldClass} placeholder="you@email.com" /></label>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-xs font-bold uppercase tracking-widest">Phone<input name="phone" type="tel" autoComplete="tel" className={fieldClass} placeholder="+92 300 0000000" /></label>
            <label className="grid gap-2 text-xs font-bold uppercase tracking-widest">Interest<select name="interest" className={fieldClass}>{interests.map((item) => <option key={item}>{item}</option>)}</select></label>
          </div>
          <label className="grid gap-2 text-xs font-bold uppercase tracking-widest">Message<textarea required name="message" rows={5} className="w-full border border-input bg-background p-4 text-sm outline-none transition-colors focus:border-primary" placeholder="Tell us about your goals" /></label>
          <Button type="submit" className="h-12 rounded-none font-bold uppercase sm:w-56">Send enquiry <Send /></Button>
        </form>
      </div>
      <div data-reveal="right" className="bg-panel p-7 sm:p-10">
        <h2 className="font-display text-3xl font-black uppercase">Studio details</h2>
        <div className="mt-8 grid gap-7 text-sm">
           <p className="flex gap-4"><MapPin className="size-5 shrink-0 text-primary" /><span>Mehmoodabad #2, Main Road,<br />near Baig Sons Super Store, Karachi</span></p>
           <p className="flex gap-4"><Phone className="size-5 shrink-0 text-primary" /><span><a href="tel:+923208200254" className="hover:text-primary">0320-8200254 · WhatsApp & hiring</a><br/><a href="tel:+923090945325" className="hover:text-primary">0309-0945325 · Google listing</a></span></p>
           <p className="flex gap-4"><Mail className="size-5 shrink-0 text-primary" /><span>Instagram · Facebook · YouTube · TikTok</span></p>
           <p className="flex gap-4"><Clock className="size-5 shrink-0 text-primary" /><span>Open daily<br />Closes at 2:00 AM</span></p>
        </div>
        <div className="mt-10 border-l-2 border-primary pl-5 font-display text-xl font-bold uppercase leading-tight">Expansion coming to Shaheed-e-Millat Road, under By-Pass, Karachi.</div>
      </div>
    </div></section>
  </PageFrame></div>;
}
