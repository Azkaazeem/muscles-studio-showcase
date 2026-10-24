import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUp, ChevronRight, Instagram, Menu, Send, X, Youtube } from "lucide-react";
import { FormEvent, ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/gym/ThemeToggle";
import logo from "@/assets/logo.png.asset.json";
import robotAvatar from "@/assets/gym-ai-robot.png";

const nav = [
  { label: "Home", to: "/" as const },
  { label: "Courses", to: "/courses" as const },
  { label: "Trainers", to: "/trainers" as const },
  { label: "Blog", to: "/blog" as const },
  { label: "About", to: "/about" as const },
  { label: "Contact", to: "/contact" as const },
];

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center gap-3 ${className}`} aria-label="The Muscles Studio home">
      <img src={logo.url} width={44} height={44} alt="The Muscles Studio logo" className="size-11 object-contain" />
      <span className="font-display text-xl font-extrabold uppercase leading-none">The Muscles<br /><span className="text-primary">Studio</span></span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {nav.map((item) => (
            <Link key={item.label} to={item.to} className={`text-xs font-bold uppercase tracking-widest transition-colors hover:text-primary ${pathname === item.to ? "text-primary" : "text-muted-foreground"}`}>{item.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild className="hidden h-11 rounded-none px-6 font-bold uppercase lg:inline-flex"><Link to="/contact">Join the studio <ChevronRight /></Link></Button>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</Button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-5 py-5 lg:hidden">
          {nav.map((item) => <Link key={item.label} to={item.to} onClick={() => setOpen(false)} className="block border-b border-border py-4 text-sm font-bold uppercase">{item.label}</Link>)}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-panel pt-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-16 flex flex-col items-center text-center font-display text-[25vw] font-black uppercase leading-[.72] sm:text-[18vw] lg:bottom-10 lg:text-[13vw]"><span className="text-foreground/[0.06]">Muscles</span><span className="text-primary/[0.10]">Studio</span></div>
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-56 lg:grid-cols-3 lg:px-8 lg:pb-72">
        <div>
          <Logo className="mb-5" />
          <p className="max-w-sm text-sm leading-7 text-muted-foreground">Premium training, certified coaching, and measurable progress for men and women in Karachi.</p>
        </div>
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-widest text-primary">Explore</p>
          <div className="grid gap-3 text-sm">
            <Link to="/">Home</Link>
            <Link to="/courses">Courses</Link>
            <Link to="/trainers">Trainers</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/about">About us</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-widest text-primary">Visit & connect</p>
          <p className="text-sm leading-6 text-muted-foreground">Mehmoodabad #2, Main Road, near Baig Sons Super Store, Karachi</p>
          <a className="mt-3 block text-sm hover:text-primary" href="tel:+923208200254">0320-8200254 · WhatsApp & hiring</a>
          <div className="mt-5 flex gap-3"><a href="https://www.instagram.com/themusclesstudio/?hl=en" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid size-10 place-items-center border border-border hover:border-primary hover:text-primary"><Instagram size={18}/></a><a href="https://youtube.com/@themusclesstudioofficial" target="_blank" rel="noreferrer" aria-label="YouTube" className="grid size-10 place-items-center border border-border hover:border-primary hover:text-primary"><Youtube size={18}/></a></div>
        </div>
      </div>
      <div className="relative border-t border-border/70 px-5 py-6 text-center text-xs uppercase tracking-widest text-muted-foreground">© 2026 The Muscles Studio</div>
    </footer>
  );
}

const cannedAnswers = [
  { keys: ["service", "training", "offer"], answer: "We offer cardio, strength training, weight loss, muscle gain, personal coaching, Zumba, Yoga and Aerobics for men and women." },
  { keys: ["course", "class", "program"], answer: "Visit Courses for strength, conditioning, mobility, Zumba, Yoga, Aerobics and the 46 Days Challenge." },
  { keys: ["trainer", "coach", "team"], answer: "Our coaching team is listed on the Trainers page with their specialities." },
  { keys: ["price", "plan", "membership", "fee"], answer: "Demo memberships start from $29/month. See the Membership section on the home page." },
  { keys: ["time", "open", "hour"], answer: "The studio is open daily and closes at 2:00 AM. Please call to confirm holiday timings." },
  { keys: ["contact", "email", "call", "visit"], answer: "Visit our Contact page or WhatsApp 0320-8200254. Our main branch is in Mehmoodabad #2, Karachi." },
];

export function DemoAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([{ from: "bot", text: "Hi! Ask me about our courses, trainers, membership or hours." }]);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const value = input.trim();
    if (!value) return;
    const match = cannedAnswers.find((item) => item.keys.some((key) => value.toLowerCase().includes(key)));
    setMessages((current) => [...current, { from: "user", text: value }, { from: "bot", text: match?.answer ?? "I can help with courses, trainers, membership, opening hours and contact details." }]);
    setInput("");
  };
  return (
    <>
      <Button size="icon" className="fixed bottom-6 right-5 z-50 size-14 overflow-hidden rounded-full border-2 border-primary shadow-2xl" onClick={() => setOpen(!open)} aria-label="Open studio assistant">{open ? <X /> : <img src={robotAvatar} width={816} height={816} alt="" className="size-full object-cover" />}</Button>
      {open && <aside className="fixed bottom-24 right-5 z-50 flex h-[430px] w-[calc(100vw-2.5rem)] max-w-sm flex-col border border-border bg-popover shadow-2xl">
        <div className="flex items-center gap-3 border-b border-border p-4"><span className="grid size-10 place-items-center overflow-hidden bg-primary"><img src={robotAvatar} loading="lazy" width={816} height={816} alt="AI gym assistant" className="size-full object-cover" /></span><div><p className="text-sm font-bold">Studio Assistant</p><p className="text-xs text-muted-foreground">Demo mode</p></div></div>
        <div className="chat-scroll flex-1 space-y-3 overflow-y-auto p-4">{messages.map((message, index) => <div key={`${message.from}-${index}`} className={`max-w-[85%] p-3 text-sm leading-6 ${message.from === "user" ? "ml-auto bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>{message.text}</div>)}</div>
        <form onSubmit={submit} className="flex gap-2 border-t border-border p-3"><input value={input} onChange={(e) => setInput(e.target.value)} className="min-w-0 flex-1 border border-input bg-background px-3 text-sm outline-none focus:border-primary" placeholder="Ask a question..." aria-label="Message" /><Button size="icon" aria-label="Send message"><Send /></Button></form>
      </aside>}
    </>
  );
}

export function PageFrame({ children }: { children: ReactNode }) {
  return <><Header /><main>{children}</main><Footer /><Button size="icon" variant="secondary" className="fixed bottom-6 left-5 z-40 size-11 rounded-full border border-border" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"><ArrowUp /></Button><DemoAssistant /></>;
}

export function PageHero({ kicker, title, highlight, text }: { kicker: string; title: string; highlight?: string; text: string }) {
  return (
    <section className="industrial-grid px-5 pb-16 pt-36 lg:px-8 lg:pb-24">
      <div className="mx-auto max-w-7xl">
        <p data-hero className="section-kicker text-xs font-bold uppercase tracking-[.25em] text-primary">{kicker}</p>
        <h1 data-hero className="mt-5 max-w-5xl font-display text-6xl font-black uppercase leading-[.9] sm:text-8xl">{title} {highlight && <span className="text-primary">{highlight}</span>}</h1>
        <p data-hero className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{text}</p>
      </div>
    </section>
  );
}
