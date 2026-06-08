import { Link } from "@tanstack/react-router";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/blog", label: "Blog" },
  { to: "/quran", label: "Quran" },
  { to: "/hadith", label: "Hadith" },
  { to: "/history", label: "Islamic History" },
  { to: "/lifestyle", label: "Lifestyle" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = typeof localStorage !== "undefined" && localStorage.getItem("theme") === "dark";
    setDark(saved);
    document.documentElement.classList.toggle("dark", saved);
  }, []);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-emerald text-emerald-foreground shadow-sm transition-transform group-hover:scale-105">
            <span className="font-display text-lg font-semibold">ن</span>
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg font-semibold text-foreground">The Light of Islam</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-gold">نُور الإسلام</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-emerald" }}
              inactiveProps={{ className: "text-foreground/70 hover:text-emerald" }}
              className="px-3 py-2 text-sm font-medium transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            aria-label="Search"
            className="hidden sm:grid h-9 w-9 place-items-center rounded-full text-foreground/70 hover:bg-secondary hover:text-emerald transition"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            aria-label="Toggle dark mode"
            onClick={toggleDark}
            className="grid h-9 w-9 place-items-center rounded-full text-foreground/70 hover:bg-secondary hover:text-emerald transition"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            aria-label="Open menu"
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 lg:hidden place-items-center rounded-full text-foreground/70 hover:bg-secondary"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-border/60 bg-background">
          <div className="mx-auto max-w-7xl px-4 py-2 sm:px-6 lg:px-8">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "text-emerald" }}
                inactiveProps={{ className: "text-foreground/80" }}
                className="block rounded-md px-3 py-2 text-base font-medium hover:bg-secondary"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
