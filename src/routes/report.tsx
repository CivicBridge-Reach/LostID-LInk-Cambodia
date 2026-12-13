import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Camera, CheckCircle2, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { setDemo } from "@/lib/demo-store";

export const Route = createFileRoute("/report")({
  head: () => ({
    meta: [
      { title: "LostID Link – រាយការណ៍អត្តសញ្ញាណប័ណ្ណបាត់" },
      { name: "description", content: "រាយការណ៍អត្តសញ្ញាណប័ណ្ណបាត់ក្នុង ៤ ជំហាន" },
      { property: "og:title", content: "រាយការណ៍អត្តសញ្ញាណប័ណ្ណបាត់" },
      { property: "og:description", content: "រាយការណ៍អត្តសញ្ញាណប័ណ្ណបាត់ក្នុង ៤ ជំហាន" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Report,
});

const titles = ["ព័ត៌មានផ្ទាល់ខ្លួន", "ព័ត៌មានអត្តសញ្ញាណប័ណ្ណបាត់", "ផ្ទៀងផ្ទាត់លេខទូរស័ព្ទ", "ផ្ទៀងផ្ទាត់មុខដោយ AI"];

function Report() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState({ name: "", dob: "", nid: "", place: "", date: "", reason: "", phone: "", code: "" });
  const [codeSent, setCodeSent] = useState(false);
  const [scan, setScan] = useState<"idle" | "scanning" | "done">("idle");
  const [error, setError] = useState("");
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  useEffect(() => {
    if (scan !== "scanning") return;
    const t = setTimeout(() => setScan("done"), 2000);
    return () => clearTimeout(t);
  }, [scan]);

  function next() {
    const missing =
      (step === 0 && (!f.name || !f.dob)) ||
      (step === 1 && (!f.place || !f.date || !f.reason)) ||
      (step === 2 && f.code.length !== 6);
    if (missing) return setError(step === 2 ? "សូមបញ្ចូលលេខកូដ ៦ ខ្ទង់" : "សូមបំពេញព័ត៌មានដែលចាំបាច់");
    setError("");
    if (step === 3) { const { code: _c, ...person } = f; setDemo({ person, stage: 0 }); }
    setStep(step + 1);
  }

  if (step === 4) {
    return (
      <div className="flex flex-col items-center px-6 pt-20 text-center">
        <CheckCircle2 className="size-20 text-teal" />
        <h1 className="mt-4 text-xl font-bold">បានដាក់ស្នើរបាយការណ៍ដោយជោគជ័យ</h1>
        <p className="mt-2 text-muted-foreground">យើងនឹងជួយស្វែងរកអត្តសញ្ញាណប័ណ្ណរបស់អ្នក។ សូមតាមដានស្ថានភាពនៅទំព័រតាមដាន។</p>
        <Link to="/tracking" className="mt-8 w-full rounded-xl bg-primary py-3 font-semibold text-primary-foreground">
          មើលស្ថានភាពសំណើ
        </Link>
      </div>
    );
  }

  return (
    <div className="px-5 pt-5">
      <div className="flex items-center gap-3">
        {step > 0 ? (
          <button aria-label="ថយក្រោយ" onClick={() => setStep(step - 1)}><ArrowLeft className="size-5" /></button>
        ) : (
          <Link to="/" aria-label="ថយក្រោយ"><ArrowLeft className="size-5" /></Link>
        )}
        <p className="text-sm text-muted-foreground">ជំហានទី {step + 1} នៃ ៤</p>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`h-1.5 rounded-full ${i <= step ? "bg-teal" : "bg-muted"}`} />
        ))}
      </div>
      <h1 className="mt-6 text-xl font-bold">{titles[step]}</h1>

      <div className="mt-5 grid gap-4">
        {step === 0 && (
          <>
            <Field label="ឈ្មោះពេញ *"><Input value={f.name} onChange={set("name")} placeholder="ឧ. សុខ ចាន់ធា" /></Field>
            <Field label="ថ្ងៃខែឆ្នាំកំណើត *"><Input type="date" value={f.dob} onChange={set("dob")} /></Field>
            <Field label="លេខអត្តសញ្ញាណប័ណ្ណ (បើមាន)"><Input value={f.nid} onChange={set("nid")} /></Field>
          </>
        )}
        {step === 1 && (
          <>
            <Field label="ទីកន្លែងដែលបាត់ *"><Input value={f.place} onChange={set("place")} placeholder="ឧ. ផ្សារធំថ្មី ភ្នំពេញ" /></Field>
            <Field label="កាលបរិច្ឆេទដែលបាត់ *"><Input type="date" value={f.date} onChange={set("date")} /></Field>
            <Field label="មូលហេតុ ឬកាលៈទេសៈ *"><Textarea value={f.reason} onChange={set("reason")} rows={4} /></Field>
          </>
        )}
        {step === 2 && (
          <>
            <Field label="លេខទូរស័ព្ទ"><Input type="tel" value={f.phone} onChange={set("phone")} placeholder="012 345 678" /></Field>
            <button
              onClick={() => setCodeSent(true)}
              disabled={!f.phone}
              className="rounded-xl border border-primary py-3 font-semibold text-primary disabled:opacity-40"
            >
              {codeSent ? "ផ្ញើលេខកូដម្តងទៀត" : "ផ្ញើលេខកូដ OTP"}
            </button>
            {codeSent && (
              <Field label="លេខកូដ ៦ ខ្ទង់ (សាកល្បង៖ វាយលេខណាមួយ)">
                <Input inputMode="numeric" maxLength={6} value={f.code} onChange={(e) => setF({ ...f, code: e.target.value.replace(/\D/g, "") })} className="text-center text-xl tracking-[0.5em]" />
              </Field>
            )}
          </>
        )}
        {step === 3 && (
          <div className="flex flex-col items-center gap-4 py-4">
            <div className={`flex size-48 items-center justify-center rounded-full border-4 ${scan === "done" ? "border-teal" : "border-dashed border-primary"}`}>
              {scan === "idle" && <Camera className="size-12 text-primary" />}
              {scan === "scanning" && <Loader2 className="size-12 animate-spin text-primary" />}
              {scan === "done" && <CheckCircle2 className="size-14 text-teal" />}
            </div>
            <p className="text-center text-sm text-muted-foreground">
              {scan === "idle" && "ដាក់មុខរបស់អ្នកក្នុងរង្វង់"}
              {scan === "scanning" && "កំពុងប្រៀបធៀបជាមួយកំណត់ត្រារដ្ឋាភិបាល…"}
              {scan === "done" && "បានផ្ទៀងផ្ទាត់អត្តសញ្ញាណ"}
            </p>
            {scan === "idle" && (
              <button onClick={() => setScan("scanning")} className="w-full rounded-xl border border-primary py-3 font-semibold text-primary">
                ចាប់ផ្តើមស្កេនមុខ
              </button>
            )}
          </div>
        )}
        {error && <p className="text-sm text-destructive">{error}</p>}
        {(step < 3 || scan === "done") && (
          <button onClick={next} className="rounded-xl bg-primary py-3 font-semibold text-primary-foreground">
            {step === 3 ? "ដាក់ស្នើរបាយការណ៍" : "បន្ទាប់"}
          </button>
        )}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}
