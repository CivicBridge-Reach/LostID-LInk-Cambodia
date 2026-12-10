import { Link } from "@tanstack/react-router";
import { CreditCard, Home, Phone, Search } from "lucide-react";
import type { ReactNode } from "react";

const tabs = [
  { to: "/", label: "ទំព័រដើម", icon: Home },
  { to: "/tracking", label: "តាមដាន", icon: Search },
  { to: "/card", label: "ប័ណ្ណ", icon: CreditCard },
  { to: "/contact", label: "ទំនាក់ទំនង", icon: Phone },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-muted font-sans">
      <div className="relative mx-auto flex min-h-screen max-w-md flex-col bg-background shadow-xl">
        <main className="flex-1 pb-24">{children}</main>
        <nav className="fixed bottom-0 left-1/2 z-20 grid w-full max-w-md -translate-x-1/2 grid-cols-4 border-t bg-background">
          {tabs.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: to === "/" }}
              className="flex flex-col items-center gap-1 py-3 text-xs text-muted-foreground"
              activeProps={{ className: "text-primary font-semibold" }}
            >
              <Icon className="size-5" />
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
    <div className="flex items-center gap-2">
      <div className="flex size-9 items-center justify-center rounded-xl bg-teal text-teal-foreground font-bold">ID</div>
      <span className="text-lg font-bold">LostID Link</span>
    </div>
  );
}
