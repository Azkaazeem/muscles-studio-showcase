import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("tms-theme");
    const isLight = stored === "light";
    setLight(isLight);
    document.documentElement.classList.toggle("light", isLight);
  }, []);

  const toggle = () => {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("light", next);
    localStorage.setItem("tms-theme", next ? "light" : "dark");
  };

  return (
    <Button variant="secondary" size="icon" onClick={toggle} aria-label={light ? "Switch to dark theme" : "Switch to light theme"} className="rounded-none">
      {light ? <Moon /> : <Sun />}
    </Button>
  );
}
