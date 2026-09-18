import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUp, Bot, ChevronRight, Dumbbell, Github, Linkedin, Mail, Menu, Send, X } from "lucide-react";
import { FormEvent, ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";

const nav = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/", hash: "services" },
  { label: "Membership", to: "/", hash: "membership" },
  { label: "About", to: "/about" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link to="/" className="flex items-center gap-3" aria-label="The Muscles Studio home">
          <span className="grid size-10 place-items-center bg-primary text-primary-foreground"><Dumbbell size={21} strokeWidth={2.5} /></span>
          <span className="font-display text-xl font-extrabold uppercase leading-none">The Muscles<br/><span className="text-primary">Studio</span></span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {nav.map((item) => "hash" in item ? <a key={item.label} href={`/#${item.hash}`} className="text-xs font-bold uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary">{item.label}</a> : <Link key={item.label} to={item.to} className={`text-xs font-bold uppercase tracking-widest transition-colors hover:text-primary ${pathname === item.to ? "text-primary" : "text-muted-foreground"}`}>{item.label}</Link>)}
        </nav>
        <Button asChild className="hidden h-11 rounded-none px-6 font-bold uppercase md:inline-flex"><a href="#membership">Join the studio <ChevronRight /></a></Button>
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</Button>
      </div>
      {open && <nav className="border-t border-border bg-background px-5 py-5 md:hidden">{nav.map((item) => "hash" in item ? <a key={item.label} href={`/#${item.hash}`} onClick={() => setOpen(false)} className="block border-b border-border py-4 text-sm font-bold uppercase">{item.label}</a> : <Link key={item.label} to={item.to} onClick={() => setOpen(false)} className="block border-b border-border py-4 text-sm font-bold uppercase">{item.label}</Link>)}</nav>}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-panel pt-24">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 whitespace-nowrap text-center font-display text-[18vw] font-black uppercase leading-none text-foreground/[0.035]">Muscles Studio</div>
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-28 lg:grid-cols-3 lg:px-8">
        <div><div className="mb-5 flex items-center gap-3"><span className="grid size-10 place-items-center bg-primary text-primary-foreground"><Dumbbell /></span><span className="font-display text-2xl font-black uppercase">The Muscles Studio</span></div><p className="max-w-sm text-sm leading-7 text-muted-foreground">Built for people who want stronger bodies, sharper discipline, and measurable progress.</p></div>
        <div><p className="mb-5 text-xs font-bold uppercase tracking-widest text-primary">Explore</p><div className="grid gap-3 text-sm"><Link to="/">Home</Link><Link to="/" hash="services">Services</Link><Link to="/" hash="membership">Membership</Link><Link to="/about">About us</Link></div></div>
        <div><p className="mb-5 text-xs font-bold uppercase tracking-widest text-primary">Demo contact</p><p className="text-sm text-muted-foreground">Mon — Sat · 6:00 AM — 11:00 PM</p><a className="mt-3 block text-sm hover:text-primary" href="mailto:azkaazeem804@gmail.com">azkaazeem804@gmail.com</a></div>
      </div>
      <div className="relative border-t border-border/70 px-5 py-6 text-center text-xs uppercase tracking-widest text-muted-foreground">© 2026 The Muscles Studio</div>
    </footer>
  );
}

const cannedAnswers = [
  { keys: ["service", "training", "offer"], answer: "We offer strength training, conditioning, personal coaching, and mobility sessions." },
  { keys: ["price", "plan", "membership", "fee"], answer: "Demo memberships start from $29/month. See the Membership section for all plans." },
  { keys: ["time", "open", "hour"], answer: "The demo schedule is Monday to Saturday, 6:00 AM to 11:00 PM." },
  { keys: ["founder", "developer", "azka"], answer: "This website demo was developed by Azka Azeem. Founder details can be updated on the About page." },
];

export function DemoAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([{ from: "bot", text: "Hi! Ask me about our services, membership, hours, or team." }]);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const value = input.trim();
    if (!value) return;
    const match = cannedAnswers.find((item) => item.keys.some((key) => value.toLowerCase().includes(key)));
    setMessages((current) => [...current, { from: "user", text: value }, { from: "bot", text: match?.answer ?? "I can help with services, membership, opening hours, and team information." }]);
    setInput("");
  };
  return (
    <>
      <Button size="icon" className="fixed bottom-6 right-5 z-50 size-14 rounded-full shadow-2xl" onClick={() => setOpen(!open)} aria-label="Open studio assistant">{open ? <X /> : <Bot />}</Button>
      {open && <aside className="fixed bottom-24 right-5 z-50 flex h-[430px] w-[calc(100vw-2.5rem)] max-w-sm flex-col border border-border bg-popover shadow-2xl">
        <div className="flex items-center gap-3 border-b border-border p-4"><span className="grid size-9 place-items-center bg-primary text-primary-foreground"><Bot size={18}/></span><div><p className="text-sm font-bold">Studio Assistant</p><p className="text-xs text-muted-foreground">Demo mode</p></div></div>
        <div className="chat-scroll flex-1 space-y-3 overflow-y-auto p-4">{messages.map((message, index) => <div key={`${message.from}-${index}`} className={`max-w-[85%] p-3 text-sm leading-6 ${message.from === "user" ? "ml-auto bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>{message.text}</div>)}</div>
        <form onSubmit={submit} className="flex gap-2 border-t border-border p-3"><input value={input} onChange={(e) => setInput(e.target.value)} className="min-w-0 flex-1 border border-input bg-background px-3 text-sm outline-none focus:border-primary" placeholder="Ask a question..." aria-label="Message"/><Button size="icon" aria-label="Send message"><Send /></Button></form>
      </aside>}
    </>
  );
}

export function PageFrame({ children }: { children: ReactNode }) {
  return <><Header /><main>{children}</main><Footer /><Button size="icon" variant="secondary" className="fixed bottom-6 left-5 z-40 size-11 rounded-full border border-border" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"><ArrowUp /></Button><DemoAssistant /></>;
}

export const SocialLinks = () => <div className="flex gap-2"><Button asChild size="icon" variant="secondary"><a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a></Button><Button asChild size="icon" variant="secondary"><a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a></Button><Button asChild size="icon" variant="secondary"><a href="mailto:azkaazeem804@gmail.com" aria-label="Email"><Mail /></a></Button></div>;