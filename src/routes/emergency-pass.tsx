import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/emergency-pass")({
  head: () => ({
    meta: [
      { title: "LostID Link – ប័ណ្ណបណ្តោះអាសន្ន" },
      { name: "description", content: "គំរូប័ណ្ណបណ្តោះអាសន្នសម្រាប់តម្រូវការបន្ទាន់។ គំរូសាកល្បង មិនមែនជាឯកសារផ្លូវការ។" },
      { property: "og:title", content: "LostID Link – ប័ណ្ណបណ្តោះអាសន្ន" },
      { property: "og:description", content: "មើលគំរូប័ណ្ណបណ្តោះអាសន្នជាភាសាខ្មែរ" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EmergencyPassPage,
});

function EmergencyPassPage() {
  return (
    <div className="px-5 pt-6">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-primary">
        <ArrowLeft className="size-4" /> ត្រឡប់ទៅទំព័រដើម
      </Link>
      <h1 className="mt-6 text-xl font-bold leading-relaxed">ប័ណ្ណបណ្តោះអាសន្ន</h1>
      <div className="mt-8 rounded-2xl border bg-muted/40 p-3 shadow-sm">
        <svg
          role="img"
          aria-label="គំរូប័ណ្ណបណ្តោះអាសន្ន មិនមែនជាឯកសារផ្លូវការ"
          viewBox="0 0 600 380"
          className="block h-auto w-full rounded-xl font-sans"
        >
          <rect width="600" height="380" rx="24" className="fill-card" />
          <path d="M24 0H576Q600 0 600 24V100H0V24Q0 0 24 0" className="fill-primary" />
          <text x="30" y="46" fontSize="25" fontWeight="700" className="fill-primary-foreground">ប័ណ្ណបណ្តោះអាសន្ន</text>
          <text x="30" y="78" fontSize="16" className="fill-primary-foreground">សម្រាប់តម្រូវការបន្ទាន់</text>
          <rect x="453" y="27" width="117" height="43" rx="12" className="fill-teal" />
          <text x="511" y="55" textAnchor="middle" fontSize="20" fontWeight="700" className="fill-teal-foreground">គំរូ</text>
          <rect x="30" y="124" width="136" height="161" rx="16" className="fill-muted" />
          <circle cx="98" cy="175" r="26" className="fill-primary/30" />
          <path d="M51 256V242C51 197 145 197 145 242V256Z" className="fill-primary/30" />
          <text x="98" y="276" textAnchor="middle" fontSize="13" className="fill-muted-foreground">រូបគំរូ</text>
          <text x="193" y="148" fontSize="15" className="fill-muted-foreground">ឈ្មោះ</text>
          <text x="193" y="178" fontSize="22" fontWeight="600" className="fill-foreground">អ្នកប្រើប្រាស់គំរូ</text>
          <text x="193" y="215" fontSize="15" className="fill-muted-foreground">លេខប័ណ្ណគំរូ</text>
          <text x="193" y="245" fontSize="22" fontWeight="600" className="fill-foreground">០០០ ០០០ ០០០</text>
          <path d="M193 270H570" className="stroke-border" />
          <text x="193" y="298" fontSize="15" className="fill-muted-foreground">ព័ត៌មានទាំងអស់គឺជាព័ត៌មានគំរូ</text>
          <path d="M0 325H600V356Q600 380 576 380H24Q0 380 0 356Z" className="fill-primary/5" />
          <text x="300" y="360" textAnchor="middle" fontSize="20" fontWeight="700" className="fill-primary">គំរូសាកល្បង • មិនមែនជាឯកសារផ្លូវការ</text>
        </svg>
      </div>
    </div>
  );
}