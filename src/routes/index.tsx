import { createFileRoute, Link } from "@tanstack/react-router";
import { Camera, FileText, MapPin, Smartphone } from "lucide-react";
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

const steps = [
  { icon: FileText, title: "ព័ត៌មានផ្ទាល់ខ្លួន", text: "ឈ្មោះ ថ្ងៃខែឆ្នាំកំណើត លេខអត្តសញ្ញាណប័ណ្ណ" },
  { icon: MapPin, title: "ព័ត៌មានអត្តសញ្ញាណប័ណ្ណបាត់", text: "ទីកន្លែង កាលបរិច្ឆេទ និងមូលហេតុ" },
  { icon: Smartphone, title: "ផ្ទៀងផ្ទាត់លេខទូរស័ព្ទ", text: "បញ្ចូលលេខកូដ OTP ដែលបានផ្ញើ" },
  { icon: Camera, title: "ផ្ទៀងផ្ទាត់មុខដោយ AI", text: "ប្រៀបធៀបជាមួយកំណត់ត្រារដ្ឋាភិបាល" },
];

function Index() {
  return (
    <div>
      <section className="bg-hero px-5 pb-10 pt-6 text-primary-foreground">
        <ShieldLogo />
        <h1 className="mt-8 text-2xl font-bold leading-relaxed">
          រាយការណ៍អត្តសញ្ញាណប័ណ្ណជាតិបាត់ ដោយសុវត្ថិភាព និងងាយស្រួល
        </h1>
        <p className="mt-3 text-sm opacity-90">បញ្ចប់ការរាយការណ៍ក្នុង ៤ ជំហាន ដោយមិនចាំបាច់ធ្វើដំណើរ។</p>
        <div className="mt-6 grid gap-3">
          <Link to="/report" className="rounded-xl bg-teal py-3 text-center font-semibold text-teal-foreground">
            ចាប់ផ្តើមរាយការណ៍
          </Link>
          <Link to="/account" className="rounded-xl border border-primary-foreground/40 py-3 text-center font-semibold">
            មើលស្ថានភាពសំណើ
          </Link>
        </div>
      </section>
      <section className="px-5 py-8">
        <h2 className="text-lg font-bold">ដំណើរការ ៤ ជំហាន</h2>
        <div className="mt-4 grid gap-3">
          {steps.map((s, i) => (
            <div key={s.title} className="flex items-center gap-4 rounded-2xl border bg-card p-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <s.icon className="size-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">ជំហានទី {i + 1}</p>
                <p className="font-semibold">{s.title}</p>
                <p className="text-sm text-muted-foreground">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <footer className="mx-5 rounded-2xl bg-primary p-5 text-sm text-primary-foreground">
        <p className="font-semibold">LostID Link</p>
        <p className="mt-1 opacity-80">© 2026 រក្សាសិទ្ធិគ្រប់យ៉ាង</p>
      </footer>
    </div>
  );
}
