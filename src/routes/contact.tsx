import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "LostID Link – ទំនាក់ទំនង" },
      { name: "description", content: "ទាក់ទងក្រុមការងារ LostID Link" },
      { property: "og:title", content: "ទំនាក់ទំនង" },
      { property: "og:description", content: "ទាក់ទងក្រុមការងារ LostID Link" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div className="px-5 pt-6">
      <h1 className="text-xl font-bold">ទំនាក់ទំនង</h1>
      <div className="mt-4 grid gap-3 text-sm">
        <p className="flex items-center gap-3"><Phone className="size-4 text-primary" /> 023 123 456</p>
        <p className="flex items-center gap-3"><Mail className="size-4 text-primary" /> support@lostid.link</p>
        <p className="flex items-center gap-3"><MapPin className="size-4 text-primary" /> ភ្នំពេញ កម្ពុជា</p>
      </div>
      {sent ? (
        <p className="mt-8 rounded-2xl bg-teal/20 p-5 text-center font-semibold">បានផ្ញើសាររបស់អ្នកហើយ។ សូមអរគុណ!</p>
      ) : (
        <form className="mt-8 grid gap-3" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <Input required placeholder="ឈ្មោះ" />
          <Input required type="tel" placeholder="លេខទូរស័ព្ទ" />
          <Textarea required rows={4} placeholder="សាររបស់អ្នក" />
          <button className="rounded-xl bg-primary py-3 font-semibold text-primary-foreground">ផ្ញើសារ</button>
        </form>
      )}
    </div>
  );
}
