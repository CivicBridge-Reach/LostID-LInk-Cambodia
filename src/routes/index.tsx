import { createFileRoute, Link } from "@tanstack/react-router";
import { CreditCard, FilePlus, FileWarning, Search } from "lucide-react";
import { ShieldLogo } from "@/components/AppShell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LostID Link – ទំព័រដើម" },
      { name: "description", content: "រាយការណ៍អត្តសញ្ញាណប័ណ្ណជាតិបាត់ ដោយសុវត្ថិភាព និងងាយស្រួល" },
      { property: "og:title", content: "LostID Link" },
      { property: "og:description", content: "រាយការណ៍អត្តសញ្ញាណប័ណ្ណជាតិបាត់ ដោយសុវត្ថិភាព និងងាយស្រួល" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const tiles = [
  { to: "/report", icon: FileWarning, title: "រាយការណ៍", text: "រាយការណ៍ប័ណ្ណបាត់ ៤ ជំហាន" },
  { to: "/tracking", icon: Search, title: "តាមដាន", text: "មើលស្ថានភាពសំណើ" },
  { to: "/request", icon: FilePlus, title: "ស្នើសុំប័ណ្ណថ្មី", text: "ប្រើព័ត៌មានដែលមានស្រាប់" },
  { to: "/card", icon: CreditCard, title: "ប័ណ្ណរបស់ខ្ញុំ", text: "អត្តសញ្ញាណប័ណ្ណឌីជីថល" },
] as const;

function Index() {
  return (
    <div>
      <section className="bg-hero px-5 pb-14 pt-6 text-primary-foreground">
        <ShieldLogo />
        <h1 className="mt-8 text-2xl font-bold leading-relaxed">
          រាយការណ៍អត្តសញ្ញាណប័ណ្ណជាតិបាត់ ដោយសុវត្ថិភាព និងងាយស្រួល
        </h1>
        <p className="mt-3 text-sm opacity-90">បញ្ចប់ការរាយការណ៍ក្នុង ៤ ជំហាន ដោយមិនចាំបាច់ធ្វើដំណើរ។</p>
        <div className="mt-6 grid gap-3">
          <Link to="/report" className="rounded-xl bg-teal py-3 text-center font-semibold text-teal-foreground">
            ចាប់ផ្តើមរាយការណ៍
          </Link>
          <Link to="/tracking" className="rounded-xl border border-primary-foreground/40 py-3 text-center font-semibold">
            មើលស្ថានភាពសំណើ
          </Link>
        </div>
      </section>
      <section className="-mt-6 grid grid-cols-2 gap-3 px-5">
        {tiles.map((t, i) => (
          <Link key={t.to} to={t.to} className="rounded-2xl border bg-card p-4 shadow-sm">
            <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><t.icon className="size-5" /></div>
            <p className="mt-3 text-xs text-muted-foreground">{i + 1}</p>
            <p className="font-semibold">{t.title}</p>
            <p className="text-xs text-muted-foreground">{t.text}</p>
          </Link>
        ))}
      </section>
      <div className="h-8" />
      <footer className="mx-5 rounded-2xl bg-primary p-5 text-sm text-primary-foreground">
        <p className="font-semibold">LostID Link</p>
        <p className="mt-1 opacity-80">© 2026 រក្សាសិទ្ធិគ្រប់យ៉ាង</p>
      </footer>
    </div>
  );
}
