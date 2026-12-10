import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { CheckCircle2 } from "lucide-react";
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

function RequestPage() {
  const { stage, person } = useDemo();
  useEffect(() => {
    if (stage === 0) setDemo({ stage: 1 });
  }, [stage]);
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
