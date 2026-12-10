import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { RotateCw, User } from "lucide-react";
import { useDemo } from "@/lib/demo-store";

export const Route = createFileRoute("/card")({
  head: () => ({
    meta: [
      { title: "LostID Link – ប័ណ្ណរបស់ខ្ញុំ" },
      { name: "description", content: "ច្បាប់ចម្លងឌីជីថលនៃអត្តសញ្ញាណប័ណ្ណរបស់អ្នក" },
      { property: "og:title", content: "ប័ណ្ណរបស់ខ្ញុំ" },
      { property: "og:description", content: "ច្បាប់ចម្លងឌីជីថលនៃអត្តសញ្ញាណប័ណ្ណរបស់អ្នក" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CardPage,
});

function CardPage() {
  const { person } = useDemo();
  const [flipped, setFlipped] = useState(false);
  const rows = [
    ["ឈ្មោះ", person.name],
    ["ថ្ងៃខែឆ្នាំកំណើត", person.dob],
    ["លេខអត្តសញ្ញាណប័ណ្ណ", person.nid || "—"],
    ["ទីកន្លែង", person.place || "—"],
    ["លេខទូរស័ព្ទ", person.phone || "—"],
  ];
  return (
    <div className="px-5 pt-6">
      <h1 className="text-xl font-bold">អត្តសញ្ញាណប័ណ្ណឌីជីថល</h1>
      <button
        aria-label="ត្រឡប់ប័ណ្ណ"
        onClick={() => setFlipped(!flipped)}
        className="mt-5 block aspect-[1.6] w-full [perspective:1000px]"
      >
        <div className={`relative size-full transition-transform duration-700 [transform-style:preserve-3d] ${flipped ? "[transform:rotateY(180deg)]" : ""}`}>
          <div className="absolute inset-0 flex gap-4 rounded-2xl bg-hero p-4 text-left text-primary-foreground [backface-visibility:hidden]">
            <div className="flex w-1/3 items-center justify-center rounded-xl bg-primary-foreground/15"><User className="size-12" /></div>
            <div className="min-w-0 text-xs leading-relaxed">
              <p className="text-sm font-bold">ព្រះរាជាណាចក្រកម្ពុជា</p>
              <p className="opacity-80">អត្តសញ្ញាណប័ណ្ណសញ្ជាតិខ្មែរ</p>
              <p className="mt-2 font-semibold">{person.name}</p>
              <p>{person.dob}</p>
              <p className="font-mono">{person.nid}</p>
            </div>
          </div>
          <div className="absolute inset-0 flex flex-col justify-between rounded-2xl bg-primary p-4 text-left text-xs text-primary-foreground [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <p>ទីកន្លែងកំណើត៖ {person.place}</p>
            <p className="font-mono tracking-widest opacity-80">IDKHM{person.nid}&lt;&lt;&lt;&lt;&lt;&lt;</p>
          </div>
        </div>
      </button>
      <p className="mt-2 flex items-center justify-center gap-1 text-xs text-muted-foreground"><RotateCw className="size-3" /> ចុចលើប័ណ្ណដើម្បីត្រឡប់</p>
      <h2 className="mt-6 font-bold">ព័ត៌មានផ្ទាល់ខ្លួន</h2>
      <dl className="mt-3 divide-y rounded-2xl border bg-card text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 p-4">
            <dt className="text-muted-foreground">{k}</dt>
            <dd className="font-medium">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
