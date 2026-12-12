import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FilePlus2, FileSearch, ShieldCheck, Smartphone, CircleHelp } from "lucide-react";
import { ShieldLogo } from "@/components/AppShell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LostID Link Cambodia – ទំព័រដើម" },
      { name: "description", content: "គំរូសេវាឌីជីថលសម្រាប់ណែនាំការរាយការណ៍អត្តសញ្ញាណប័ណ្ណជាតិបាត់" },
      { property: "og:title", content: "LostID Link Cambodia" },
      { property: "og:description", content: "គំរូសេវាឌីជីថលសម្រាប់ណែនាំការរាយការណ៍អត្តសញ្ញាណប័ណ្ណជាតិបាត់" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const actions = [
  { to: "/report", icon: FilePlus2, number: "០១", title: "រាយការណ៍អត្តសញ្ញាណប័ណ្ណបាត់", text: "សាកល្បងបំពេញទម្រង់រាយការណ៍ជាជំហានៗ", action: "ចាប់ផ្តើម", featured: true },
  { to: "/tracking", icon: FileSearch, number: "០២", title: "តាមដានសំណើ", text: "មើលឧទាហរណ៍នៃដំណាក់កាល និងការណែនាំ", action: "មើលស្ថានភាព", featured: false },
  { to: "/request", icon: Smartphone, number: "០៣", title: "ស្នើសុំប័ណ្ណជំនួស", text: "ស្វែងយល់ពីលំហូរសំណើប័ណ្ណថ្មី", action: "ស្វែងយល់", featured: false },
] as const;

function Index() {
  return (
    <div className="pb-5">
      <section className="relative overflow-hidden bg-hero px-5 pb-8 pt-6 text-primary-foreground">
        <div className="flex items-center justify-between gap-3">
          <ShieldLogo />
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium tracking-wide">គំរូសាកល្បង</span>
        </div>
        <div className="relative mt-9">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">LOSTID LINK CAMBODIA</p>
          <h1 className="mt-3 max-w-sm text-[26px] font-bold leading-[1.55]">
            ជំហានងាយៗ ដើម្បីដោះស្រាយករណីបាត់អត្តសញ្ញាណប័ណ្ណ
          </h1>
          <p className="mt-3 max-w-sm text-sm leading-7 text-primary-foreground/80">
            ស្វែងយល់ពីរបៀបរាយការណ៍ តាមដាន និងស្នើសុំប័ណ្ណជំនួស តាមរយៈគំរូសេវាឌីជីថលមួយ។
          </p>
          <Link to="/report" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary shadow-lg transition hover:bg-white/90">
            ចាប់ផ្តើមរាយការណ៍ <ArrowRight className="size-4" />
          </Link>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-14 -right-10 flex size-48 items-center justify-center rounded-full border border-white/10 bg-white/5">
          <ShieldCheck className="size-24 text-teal/70" strokeWidth={1} />
        </div>
      </section>

      <section className="px-5 pt-6">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-wide text-primary">សេវាកម្ម</p>
            <h2 className="mt-1 text-lg font-bold">តើអ្នកចង់ធ្វើអ្វី?</h2>
          </div>
          <span className="text-xs text-muted-foreground">៣ ជំហានសំខាន់</span>
        </div>
        <div className="mt-4 grid gap-3">
          {actions.map((item) => (
            <Link key={item.to} to={item.to} className="group flex items-center gap-4 rounded-2xl border bg-card p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/8 text-primary">
                <item.icon className="size-5" strokeWidth={1.8} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold tracking-wider text-muted-foreground">{item.number}</span>
                  <h3 className="text-sm font-bold">{item.title}</h3>
                </div>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">{item.text}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary">{item.action} <ArrowRight className="size-3 transition group-hover:translate-x-1" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-5 mt-6 rounded-2xl border border-teal/30 bg-teal/5 p-4">
        <div className="flex items-start gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-teal/15 text-primary"><CircleHelp className="size-5" /></div>
          <div>
            <h2 className="text-sm font-bold">អំពីគំរូសាកល្បងនេះ</h2>
            <p className="mt-1 text-xs leading-6 text-muted-foreground">
              នេះជាគំរូសម្រាប់បង្ហាញលំហូរសេវាប៉ុណ្ណោះ។ ការផ្ទៀងផ្ទាត់ OTP ស្កេនមុខ ការរក្សាទុករបាយការណ៍ និងការភ្ជាប់ទិន្នន័យរដ្ឋាភិបាល មិនទាន់ដំណើរការជាសេវាពិតទេ។
            </p>
          </div>
        </div>
      </section>
      <footer className="px-5 pt-6 text-center">
        <p className="text-xs font-semibold text-foreground">LostID Link Cambodia</p>
        <p className="mt-1 text-[11px] text-muted-foreground">គំរូសាកល្បង • មិនមែនជាសេវារដ្ឋាភិបាលផ្លូវការ</p>
      </footer>
    </div>
  );
}
