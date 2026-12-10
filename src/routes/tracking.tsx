import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, Clock, FileText, MapPin } from "lucide-react";
import { PICKUP_CODE, setDemo, useDemo } from "@/lib/demo-store";

export const Route = createFileRoute("/tracking")({
  head: () => ({
    meta: [
      { title: "LostID Link – តាមដាន" },
      { name: "description", content: "តាមដានស្ថានភាពអត្តសញ្ញាណប័ណ្ណបាត់" },
      { property: "og:title", content: "តាមដាន" },
      { property: "og:description", content: "តាមដានស្ថានភាពអត្តសញ្ញាណប័ណ្ណបាត់" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Tracking,
});

const docs = ["សំបុត្រកំណើត (ច្បាប់ដើម)", "សៀវភៅគ្រួសារ", "សៀវភៅស្នាក់នៅ", "លិខិតបញ្ជាក់ការបាត់ពីប៉ុស្តិ៍នគរបាល", "រូបថត ៤x6 ចំនួន ២សន្លឹក"];

function Tracking() {
  const { stage } = useDemo();
  return (
    <div className="grid gap-4 px-5 pt-6">
      <h1 className="text-xl font-bold">តាមដានដំណើរការ</h1>

      <Box icon={Clock} title="កំពុងស្វែងរកអត្តសញ្ញាណប័ណ្ណរបស់អ្នក">
        <p>
          ក្រុមការងាររបស់យើងនឹងស្វែងរកអត្តសញ្ញាណប័ណ្ណរបស់អ្នករយៈពេល ៧ ថ្ងៃធ្វើការ។ ប្រសិនបើក្រោយ ៧ ថ្ងៃធ្វើការ
          អត្តសញ្ញាណប័ណ្ណនៅតែរកមិនឃើញ អ្នកត្រូវបានណែនាំឱ្យស្នើសុំអត្តសញ្ញាណប័ណ្ណថ្មី។ ព័ត៌មានដែលអ្នកបានបំពេញរួច
          នឹងត្រូវប្រើដោយស្វ័យប្រវត្តិ ដូច្នេះអ្នកមិនចាំបាច់បំពេញម្តងទៀតទេ។
        </p>
        {stage === 0 && (
          <Link to="/request" className="mt-4 block rounded-xl bg-primary py-3 text-center font-semibold text-primary-foreground">
            ស្នើសុំអត្តសញ្ញាណប័ណ្ណថ្មី
          </Link>
        )}
      </Box>

      {stage >= 2 && (
        <Box icon={MapPin} title="សូមទៅផ្ទៀងផ្ទាត់ខ្លួនដោយផ្ទាល់">
          <p>សំណើរបស់អ្នកត្រូវបានអនុម័ត។ សូមអញ្ជើញទៅផ្ទៀងផ្ទាត់អត្តសញ្ញាណនៅទីកន្លែងធ្វើអត្តសញ្ញាណប័ណ្ណដែលនៅជិតអ្នកបំផុត ដោយយកឯកសារខាងក្រោមមកជាមួយ៖</p>
          <ul className="mt-3 grid gap-2">
            {docs.map((d) => (
              <li key={d} className="flex items-center gap-2"><FileText className="size-4 shrink-0 text-teal" />{d}</li>
            ))}
          </ul>
          <p className="mt-3 text-muted-foreground">បន្ទាប់ពីផ្ទៀងផ្ទាត់ ការផលិតប័ណ្ណថ្មីនឹងចំណាយពេលពី ២ ទៅ ៤ សប្តាហ៍។</p>
        </Box>
      )}

      {stage >= 3 && (
        <Box icon={BadgeCheck} title="អត្តសញ្ញាណប័ណ្ណថ្មីរបស់អ្នករួចរាល់ហើយ">
          <p>សូមអញ្ជើញមកទទួលអត្តសញ្ញាណប័ណ្ណថ្មីនៅទីកន្លែងដដែល ហើយបង្ហាញលេខកូដផ្ទៀងផ្ទាត់ខាងក្រោម៖</p>
          <p className="mt-3 rounded-xl bg-muted py-3 text-center font-mono text-lg font-bold">{PICKUP_CODE}</p>
        </Box>
      )}

      {stage >= 1 && stage < 3 && (
        <button
          onClick={() => setDemo({ stage: stage + 1 })}
          className="rounded-xl border border-dashed border-primary py-3 text-sm text-primary"
        >
          (សាកល្បង) បន្តទៅជំហានបន្ទាប់
        </button>
      )}
    </div>
  );
}

function Box({ icon: Icon, title, children }: { icon: typeof Clock; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border bg-card p-5 text-sm leading-relaxed">
      <div className="mb-3 flex items-center gap-2">
        <Icon className="size-5 shrink-0 text-primary" />
        <h2 className="font-bold">{title}</h2>
      </div>
      {children}
    </section>
  );
}
