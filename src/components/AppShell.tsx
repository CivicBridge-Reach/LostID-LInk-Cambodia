import { Link } from "@tanstack/react-router";
import { Home, Phone, Search } from "lucide-react";
import type { ReactNode } from "react";

const tabs = [
  { to: "/", label: "ទំព័រដើម", icon: Home },
  { to: "/tracking", label: "តាមដាន", icon: Search },
  { to: "/contact", label: "ទំនាក់ទំនង", icon: Phone },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-muted/70 font-sans">
      <div className="relative mx-auto flex min-h-screen w-full max-w-md flex-col overflow-x-hidden bg-background shadow-xl ring-1 ring-border/50">
        <main className="flex-1 pb-24">{children}</main>
        <nav aria-label="ការរុករកសំខាន់" className="fixed bottom-0 left-1/2 z-20 grid w-full max-w-md -translate-x-1/2 grid-cols-3 border-t bg-background/95 px-2 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2 shadow-[0_-8px_24px_rgba(15,23,42,0.06)] backdrop-blur">
          {tabs.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: to === "/" }}
              className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-medium text-muted-foreground transition-colors"
              activeProps={{ className: "flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl bg-primary/5 py-2 text-[11px] font-bold text-primary" }}
            >
              <Icon className="size-5" strokeWidth={1.8} />
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}

export function ShieldLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex size-9 items-center justify-center rounded-xl bg-teal text-teal-foreground shadow-sm">
        <span className="text-xs font-extrabold tracking-tight">ID</span>
      </div>
      <div className="leading-tight">
        <span className="block text-base font-bold tracking-tight">LostID Link</span>
        <span className="block text-[9px] font-medium tracking-[0.14em] text-current/65">CAMBODIA</span>
      </div>
    </div>
  );
}
