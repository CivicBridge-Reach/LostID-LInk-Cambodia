import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, CheckCircle2, FilePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { setDemo, useDemo } from "@/lib/demo-store";

export const Route = createFileRoute("/request")({
  head: () => ({
    meta: [
      { title: "LostID Link – ស្នើសុំប័ណ្ណថ្មី" },
      { name: "description", content: "ស្នើសុំអត្តសញ្ញាណប័ណ្ណថ្មី" },
      { property: "og:title", content: "ស្នើសុំប័ណ្ណថ្មី" },
      { property: "og:description", content: "ស្នើសុំអត្តសញ្ញាណប័ណ្ណថ្មី" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RequestPage,
});

export function RequestPage() {
  const { stage, person } = useDemo();
  if (stage === 0) {
    return (
      <div className="px-5 pt-6">
        <h1 className="text-xl font-bold leading-relaxed">ស្នើសុំអត្តសញ្ញាណប័ណ្ណថ្មី</h1>
        <div className="mt-10 flex flex-col items-center text-center">
          <div aria-hidden="true" className="relative flex size-28 items-center justify-center rounded-full bg-primary/5 text-primary">
            <FilePlus className="size-14" strokeWidth={1.5} />
            <CalendarDays className="absolute bottom-1 right-0 size-9 rounded-md bg-background p-1 text-teal" />
          </div>
          <h2 className="mt-6 text-lg font-bold leading-relaxed">អ្នកមិនទាន់បានដាក់សំណើនៅឡើយទេ</h2>
          <p className="mt-3 text-sm leading-loose text-muted-foreground">
            តើអ្នកចង់ស្នើសុំអត្តសញ្ញាណប័ណ្ណថ្មីមែនទេ? ព័ត៌មានដែលអ្នកបានបំពេញរួចនឹងត្រូវប្រើសម្រាប់សំណើនេះ។ បន្ទាប់ពីដាក់សំណើ អ្នកអាចតាមដានស្ថានភាព និងព័ត៌មានអំពីការណាត់ជួបដើម្បីផ្ទៀងផ្ទាត់អត្តសញ្ញាណដោយផ្ទាល់។
          </p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3">
          <Button asChild variant="outline" className="h-auto min-h-12 whitespace-normal py-3">
            <Link to="/">មិនទាន់ស្នើសុំ</Link>
          </Button>
          <Button onClick={() => setDemo({ stage: 1 })} className="h-auto min-h-12 whitespace-normal py-3">
            <FilePlus /> ស្នើសុំឥឡូវនេះ
          </Button>
        </div>
      </div>
    );
  }
  return (
    <div className="px-5 pt-6">
      <h1 className="text-xl font-bold">ស្នើសុំអត្តសញ្ញាណប័ណ្ណថ្មី</h1>
      <div className="mt-6 flex flex-col items-center rounded-2xl border-2 border-teal bg-card p-6 text-center">
        <CheckCircle2 className="size-16 text-teal" />
        <p className="mt-3 text-lg font-bold">សំណើត្រូវបានដាក់ជូនដោយជោគជ័យ</p>
        <p className="mt-1 text-sm text-muted-foreground">ឈ្មោះ៖ {person.name}</p>
      </div>
      <p className="mt-5 text-sm leading-relaxed">
        សូមរង់ចាំការផ្ទៀងផ្ទាត់ជាផ្លូវការពីអាជ្ញាធរមានសមត្ថកិច្ច។ យើងនឹងជូនដំណឹងអ្នកនៅទំព័រតាមដាន នៅពេលមានជំហានបន្ទាប់។
      </p>
      <Link to="/tracking" className="mt-6 block rounded-xl bg-primary py-3 text-center font-semibold text-primary-foreground">
        ទៅទំព័រតាមដាន
      </Link>
    </div>
  );
}
