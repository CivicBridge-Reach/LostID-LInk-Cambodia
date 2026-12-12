import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, Clock, FileText, MapPin, FlaskConical } from "lucide-react";
import { PICKUP_CODE, setDemo, useDemo } from "@/lib/demo-store";

export const Route = createFileRoute("/tracking")({
  head: () => ({
    meta: [
      { title: "LostID Link – តាមដានសំណើសាកល្បង" },
      { name: "description", content: "មើលដំណាក់កាលតាមដានសំណើក្នុងគំរូសាកល្បង LostID Link" },
    ],
  }),
  component: Tracking,
});

const docs = ["សំបុត្រកំណើត (ឧទាហរណ៍)", "សៀវភៅគ្រួសារ (ឧទាហរណ៍)", "សៀវភៅស្នាក់នៅ (ឧទាហរណ៍)", "ឯកសារបញ្ជាក់ផ្សេងៗ (ត្រូវផ្ទៀងផ្ទាត់ជាមួយអាជ្ញាធរ)"];

function Tracking() {
  const { stage } = useDemo();
  const steps = [
    { title: "ទទួលបានរបាយការណ៍សាកល្បង", detail: "ទិន្នន័យត្រូវបានរក្សាទុកក្នុងស្ថានភាពសាកល្បងបណ្ដោះអាសន្ន។" },
    { title: "សំណើប័ណ្ណជំនួស", detail: "បង្ហាញឧទាហរណ៍ពីការបន្តទៅសំណើប័ណ្ណថ្មី។" },
    { title: "ការផ្ទៀងផ្ទាត់ដោយផ្ទាល់", detail: "ជំហានឧទាហរណ៍ដែលត្រូវការការបញ្ជាក់ពីអាជ្ញាធរ។" },
    { title: "រួចរាល់សម្រាប់ទទួល", detail: "ស្ថានភាពចុងក្រោយសម្រាប់ការបង្ហាញសាកល្បងប៉ុណ្ណោះ។" },
  ];
  return (
    <div className="px-5 pb-5 pt-6">
      <div className="flex items-center justify-between gap-3">
        <div><p className="text-xs font-semibold text-primary">LOSTID LINK</p><h1 className="mt-1 text-xl font-bold">តាមដានដំណើរការ</h1></div>
        <span className="rounded-full bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-700">សាកល្បង</span>
      </div>
      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-500/25 bg-amber-500/5 p-4">
        <FlaskConical className="mt-0.5 size-5 shrink-0 text-amber-700" />
        <p className="text-xs leading-6 text-muted-foreground">ស្ថានភាពខាងក្រោមជាទិន្នន័យសាកល្បងដែលគ្រប់គ្រងក្នុងកម្មវិធីនេះ។ វាមិនមែនជាស្ថានភាពសំណើផ្លូវការ ឬការអាប់ដេតពីប្រព័ន្ធរដ្ឋាភិបាលទេ។</p>
      </div>

      <section className="mt-5 rounded-2xl border bg-card p-5 shadow-sm">
        <h2 className="text-sm font-bold">ដំណាក់កាលសំណើ</h2>
        <div className="mt-5 grid gap-0">
          {steps.map((item, i) => {
            const complete = i < stage;
            const current = i === stage;
            return <div key={item.title} className="relative flex gap-3 pb-5 last:pb-0">
              {i < steps.length - 1 && <span className={`absolute left-[13px] top-7 h-[calc(100%-12px)] w-px ${complete ? "bg-teal" : "bg-border"}`} />}
              <span className={`relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${complete ? "border-teal bg-teal text-teal-foreground" : current ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-muted-foreground"}`}>{complete ? "✓" : i + 1}</span>
              <div className="min-w-0 pt-0.5">
                <p className={`text-sm font-semibold ${current ? "text-primary" : ""}`}>{item.title}</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">{item.detail}</p>
                {current && <span className="mt-2 inline-block rounded-full bg-primary/8 px-2.5 py-1 text-[10px] font-semibold text-primary">ជំហានបច្ចុប្បន្ន (សាកល្បង)</span>}
              </div>
            </div>;
          })}
        </div>
      </section>

      {stage === 0 && <Link to="/request" className="mt-4 flex items-center justify-center rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground">សាកល្បងស្នើសុំប័ណ្ណជំនួស</Link>}
      {stage >= 2 && <section className="mt-4 rounded-2xl border bg-card p-4">
        <div className="flex items-center gap-2"><MapPin className="size-5 text-primary" /><h2 className="text-sm font-bold">ឯកសារឧទាហរណ៍ដែលអាចត្រូវពិនិត្យ</h2></div>
        <ul className="mt-3 grid gap-2">{docs.map((d) => <li key={d} className="flex items-start gap-2 text-xs leading-5 text-muted-foreground"><FileText className="mt-0.5 size-4 shrink-0 text-teal" />{d}</li>)}</ul>
        <p className="mt-3 text-[11px] leading-5 text-muted-foreground">បញ្ជីនេះមិនមែនជាបញ្ជីឯកសារផ្លូវការទេ។ សូមបញ្ជាក់តម្រូវការពិតជាមួយអាជ្ញាធរមានសមត្ថកិច្ច។</p>
      </section>}
      {stage >= 3 && <section className="mt-4 rounded-2xl border border-teal/30 bg-teal/5 p-4">
        <div className="flex items-center gap-2"><BadgeCheck className="size-5 text-teal" /><h2 className="text-sm font-bold">បញ្ចប់ដំណើរការសាកល្បង</h2></div>
        <p className="mt-2 text-xs leading-5 text-muted-foreground">លេខកូដខាងក្រោមជាតម្លៃសាកល្បង មិនអាចប្រើសម្រាប់ទទួលប័ណ្ណពិតបានទេ។</p>
        <p className="mt-3 rounded-xl bg-background py-3 text-center font-mono text-lg font-bold">{PICKUP_CODE}</p>
      </section>}
      {stage >= 1 && stage < 3 && <button onClick={() => setDemo({ stage: stage + 1 })} className="mt-4 w-full rounded-xl border border-dashed border-primary/50 py-3 text-xs font-semibold text-primary">បន្តទៅជំហានបន្ទាប់ (សាកល្បងតែប៉ុណ្ណោះ)</button>}
      <div className="mt-5 flex items-start gap-2 text-[11px] leading-5 text-muted-foreground"><Clock className="mt-0.5 size-4 shrink-0" /> រយៈពេល និងនីតិវិធីផ្លូវការមិនទាន់ត្រូវបានបញ្ជាក់ក្នុងគំរូនេះទេ។</div>
    </div>
  );
}
