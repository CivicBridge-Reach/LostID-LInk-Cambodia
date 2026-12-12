import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, CheckCircle2, FilePlus, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { setDemo, useDemo } from "@/lib/demo-store";

export const Route = createFileRoute("/request")({
  head: () => ({
    meta: [
      { title: "LostID Link – សំណើប័ណ្ណជំនួសសាកល្បង" },
      { name: "description", content: "សាកល្បងលំហូរស្នើសុំប័ណ្ណជំនួសក្នុង LostID Link" },
    ],
  }),
  component: RequestPage,
});

export function RequestPage() {
  const { stage, person } = useDemo();
  if (stage === 0) {
    return (
      <div className="px-5 pb-5 pt-6">
        <p className="text-xs font-semibold tracking-wide text-primary">ជំហានបន្ទាប់</p>
        <h1 className="mt-1 text-xl font-bold leading-relaxed">ស្នើសុំអត្តសញ្ញាណប័ណ្ណជំនួស</h1>
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-500/25 bg-amber-500/5 p-4">
          <FlaskConical className="mt-0.5 size-5 shrink-0 text-amber-700" />
          <p className="text-xs leading-6 text-muted-foreground">ទំព័រនេះបង្ហាញលំហូរសាកល្បងប៉ុណ្ណោះ។ មិនមានពាក្យស្នើសុំផ្លូវការត្រូវបានបញ្ជូនទៅអាជ្ញាធរទេ។</p>
        </div>
        <div className="mt-8 flex flex-col items-center text-center">
          <div aria-hidden="true" className="relative flex size-28 items-center justify-center rounded-full bg-primary/5 text-primary">
            <FilePlus className="size-14" strokeWidth={1.5} />
            <CalendarDays className="absolute bottom-1 right-0 size-9 rounded-md bg-background p-1 text-teal" />
          </div>
          <h2 className="mt-6 text-lg font-bold leading-relaxed">តើអ្នកចង់សាកល្បងដំណើរការនេះទេ?</h2>
          <p className="mt-3 text-sm leading-loose text-muted-foreground">
            គំរូនេះបង្ហាញពីរបៀបដែលព័ត៌មានដែលបានបញ្ចូលមុននេះអាចត្រូវបានយកមកប្រើម្ដងទៀត ដើម្បីកាត់បន្ថយការបំពេញព័ត៌មានដដែលៗ។ លក្ខខណ្ឌ និងនីតិវិធីពិតត្រូវការការបញ្ជាក់ពីអាជ្ញាធរ។
          </p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3">
          <Button asChild variant="outline" className="h-auto min-h-12 whitespace-normal py-3"><Link to="/">ត្រឡប់ក្រោយ</Link></Button>
          <Button onClick={() => setDemo({ stage: 1 })} className="h-auto min-h-12 whitespace-normal py-3"><FilePlus /> សាកល្បងបន្ត</Button>
        </div>
      </div>
    );
  }
  return (
    <div className="px-5 pb-5 pt-6">
      <p className="text-xs font-semibold tracking-wide text-primary">លទ្ធផលសាកល្បង</p>
      <h1 className="mt-1 text-xl font-bold">សំណើប័ណ្ណជំនួស</h1>
      <div className="mt-6 flex flex-col items-center rounded-2xl border border-teal/30 bg-teal/5 p-6 text-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-teal/15"><CheckCircle2 className="size-9 text-teal" /></div>
        <p className="mt-4 text-lg font-bold">បានបញ្ចប់ជំហានសាកល្បង</p>
        <p className="mt-2 text-sm text-muted-foreground">ឈ្មោះក្នុងទិន្នន័យសាកល្បង៖ {person.name}</p>
      </div>
      <div className="mt-4 rounded-2xl border p-4">
        <div className="flex items-center gap-2"><FlaskConical className="size-4 text-primary" /><p className="text-sm font-bold">សូមចំណាំ</p></div>
        <p className="mt-2 text-xs leading-6 text-muted-foreground">នេះមិនមែនជាការដាក់សំណើពិត ឬការអនុម័តពីអាជ្ញាធរទេ។ ទិន្នន័យសាកល្បងត្រូវបានរក្សាទុកក្នុង memory របស់កម្មវិធី ហើយអាចបាត់នៅពេលបិទ ឬផ្ទុកកម្មវិធីឡើងវិញ។</p>
      </div>
      <Link to="/tracking" className="mt-6 block rounded-xl bg-primary py-3.5 text-center text-sm font-bold text-primary-foreground">ទៅទំព័រតាមដានសាកល្បង</Link>
    </div>
  );
}
