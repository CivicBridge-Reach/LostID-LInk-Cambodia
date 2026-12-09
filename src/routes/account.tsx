import { createFileRoute } from "@tanstack/react-router";
import { Check, User } from "lucide-react";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "LostID Link – គណនីរបស់ខ្ញុំ" },
      { name: "description", content: "តាមដានស្ថានភាពរបាយការណ៍របស់អ្នក" },
      { property: "og:title", content: "គណនីរបស់ខ្ញុំ" },
      { property: "og:description", content: "តាមដានស្ថានភាពរបាយការណ៍របស់អ្នក" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Account,
});

const stages = ["បានដាក់ស្នើ", "កំពុងពិនិត្យ", "បានផ្ទៀងផ្ទាត់", "ប័ណ្ណថ្មីរួចរាល់"];

function Account() {
  const current = 1;
  return (
    <div className="px-5 pt-6">
      <div className="flex items-center gap-3">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground"><User /></div>
        <div>
          <p className="font-bold">សុខ ចាន់ធា</p>
          <p className="text-sm text-muted-foreground">012 345 678</p>
        </div>
      </div>
      <h1 className="mt-8 text-lg font-bold">ស្ថានភាពសំណើ</h1>
      <div className="mt-3 rounded-2xl border bg-card p-5">
        <p className="text-sm text-muted-foreground">លេខយោង</p>
        <p className="font-mono font-bold">LID-2026-00123</p>
        <ol className="mt-5 grid gap-4">
          {stages.map((s, i) => (
            <li key={s} className="flex items-center gap-3">
              <span className={`flex size-7 items-center justify-center rounded-full text-xs ${i <= current ? "bg-teal text-teal-foreground" : "bg-muted text-muted-foreground"}`}>
                {i < current ? <Check className="size-4" /> : i + 1}
              </span>
              <span className={i === current ? "font-semibold" : i > current ? "text-muted-foreground" : ""}>{s}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
