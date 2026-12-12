import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Camera, CheckCircle2, Loader2, ShieldAlert } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { setDemo } from "@/lib/demo-store";

export const Route = createFileRoute("/report")({
  head: () => ({
    meta: [
      { title: "LostID Link – រាយការណ៍អត្តសញ្ញាណប័ណ្ណបាត់" },
      { name: "description", content: "សាកល្បងលំហូររាយការណ៍អត្តសញ្ញាណប័ណ្ណបាត់ក្នុង ៤ ជំហាន" },
    ],
  }),
  component: Report,
});

const titles = ["ព័ត៌មានផ្ទាល់ខ្លួន", "ព័ត៌មានអំពីការបាត់", "ផ្ទៀងផ្ទាត់លេខទូរស័ព្ទ (សាកល្បង)", "ការស្កេនមុខ (សាកល្បង)"];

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
      (step === 0 && (!f.name.trim() || !f.dob)) ||
      (step === 1 && (!f.place.trim() || !f.date || !f.reason.trim())) ||
      (step === 2 && (!codeSent || f.code.length !== 6));
    if (missing) return setError(step === 2 ? "សូមចុចផ្ញើលេខកូដសាកល្បង និងបញ្ចូលលេខ ៦ ខ្ទង់" : "សូមបំពេញព័ត៌មានដែលចាំបាច់");
    setError("");
    if (step === 3) { const { code: _c, ...person } = f; setDemo({ person, stage: 0 }); }
    setStep(step + 1);
  }

  if (step === 4) {
    return (
      <div className="px-5 pt-8">
        <div className="flex flex-col items-center rounded-3xl border bg-card px-6 py-10 text-center shadow-sm">
          <div className="flex size-20 items-center justify-center rounded-full bg-teal/10"><CheckCircle2 className="size-11 text-teal" /></div>
          <p className="mt-5 text-xs font-semibold tracking-wider text-teal-foreground">DEMO SUBMISSION</p>
          <h1 className="mt-2 text-xl font-bold">បានបញ្ចប់ការសាកល្បងដោយជោគជ័យ</h1>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">ព័ត៌មានរបស់អ្នកត្រូវបានរក្សាទុកក្នុងស្ថានភាពសាកល្បងបណ្ដោះអាសន្ននៅក្នុងកម្មវិធីនេះ។ មិនមានរបាយការណ៍ផ្លូវការត្រូវបានបញ្ជូនទៅអាជ្ញាធរទេ។</p>
          <Link to="/tracking" className="mt-7 w-full rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground">មើលដំណើរការសាកល្បង</Link>
          <Link to="/" className="mt-4 text-sm font-semibold text-primary">ត្រឡប់ទៅទំព័រដើម</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="px-5 pb-5 pt-5">
      <div className="flex items-center gap-3">
        {step > 0 ? <button aria-label="ថយក្រោយ" onClick={() => { setStep(step - 1); setError(""); }} className="flex size-9 items-center justify-center rounded-full border"><ArrowLeft className="size-4" /></button> : <Link to="/" aria-label="ថយក្រោយ" className="flex size-9 items-center justify-center rounded-full border"><ArrowLeft className="size-4" /></Link>}
        <div>
          <p className="text-xs text-muted-foreground">ជំហានទី {step + 1} នៃ ៤</p>
          <p className="text-sm font-semibold">{Math.round(((step + 1) / 4) * 100)}% រួចរាល់</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-1.5" aria-label="វឌ្ឍនភាព">
        {[0, 1, 2, 3].map((i) => <div key={i} className={`h-1.5 rounded-full transition-colors ${i <= step ? "bg-teal" : "bg-muted"}`} />)}
      </div>
      <h1 className="mt-6 text-xl font-bold">{titles[step]}</h1>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">សូមបញ្ចូលព័ត៌មានសាកល្បង ដើម្បីស្វែងយល់ពីលំហូររបស់កម្មវិធី។</p>

      <div className="mt-5 grid gap-4">
        {step === 0 && <>
          <Field label="ឈ្មោះពេញ *"><Input value={f.name} onChange={set("name")} placeholder="ឧ. សុខ ចាន់ធា" autoComplete="name" /></Field>
          <Field label="ថ្ងៃខែឆ្នាំកំណើត *"><Input type="date" value={f.dob} onChange={set("dob")} /></Field>
          <Field label="លេខអត្តសញ្ញាណប័ណ្ណ (ជាជម្រើស)"><Input value={f.nid} onChange={set("nid")} placeholder="បញ្ចូលតម្លៃសាកល្បង" /></Field>
        </>}
        {step === 1 && <>
          <Field label="ទីកន្លែងដែលបាត់ *"><Input value={f.place} onChange={set("place")} placeholder="ឧ. ផ្សារធំថ្មី ភ្នំពេញ" /></Field>
          <Field label="កាលបរិច្ឆេទដែលបាត់ *"><Input type="date" value={f.date} onChange={set("date")} /></Field>
          <Field label="មូលហេតុ ឬកាលៈទេសៈ *"><Textarea value={f.reason} onChange={set("reason")} rows={4} placeholder="ពិពណ៌នាខ្លីៗអំពីករណីបាត់..." /></Field>
        </>}
        {step === 2 && <>
          <Field label="លេខទូរស័ព្ទសាកល្បង"><Input type="tel" value={f.phone} onChange={set("phone")} placeholder="012 345 678" /></Field>
          <button onClick={() => setCodeSent(true)} disabled={!f.phone.trim()} className="rounded-xl border border-primary/30 bg-primary/5 py-3 text-sm font-semibold text-primary disabled:opacity-40">
            {codeSent ? "ផ្ញើលេខកូដសាកល្បងម្ដងទៀត" : "បង្ហាញជំហានផ្ញើ OTP"}
          </button>
          {codeSent && <Field label="លេខកូដ ៦ ខ្ទង់ (សាកល្បង)"><Input inputMode="numeric" maxLength={6} value={f.code} onChange={(e) => setF({ ...f, code: e.target.value.replace(/\D/g, "") })} placeholder="••••••" className="text-center text-xl tracking-[0.5em]" /></Field>}
          <Notice>មិនមានសារ SMS ពិតប្រាកដត្រូវបានផ្ញើទេ។ លេខកូដនេះគ្រាន់តែសម្រាប់សាកល្បងអន្តរកម្មប៉ុណ្ណោះ។</Notice>
        </>}
        {step === 3 && <div className="rounded-2xl border bg-card p-5">
          <div className="flex flex-col items-center gap-4 py-3">
            <div className={`flex size-40 items-center justify-center rounded-full border-4 ${scan === "done" ? "border-teal bg-teal/5" : "border-dashed border-primary/40 bg-primary/5"}`}>
              {scan === "idle" && <Camera className="size-12 text-primary" />}
              {scan === "scanning" && <Loader2 className="size-12 animate-spin text-primary" />}
              {scan === "done" && <CheckCircle2 className="size-14 text-teal" />}
            </div>
            <p className="text-center text-sm font-semibold">{scan === "idle" ? "សាកល្បងចាប់ផ្តើមស្កេនមុខ" : scan === "scanning" ? "កំពុងដំណើរការចលនាសាកល្បង..." : "បានបញ្ចប់ចលនាស្កេនសាកល្បង"}</p>
            <p className="text-center text-xs leading-6 text-muted-foreground">មិនប្រើកាមេរ៉ា មិនប្រៀបធៀបមុខ និងមិនភ្ជាប់ទៅកំណត់ត្រារដ្ឋាភិបាលទេ។</p>
            {scan === "idle" && <button onClick={() => setScan("scanning")} className="w-full rounded-xl border border-primary py-3 text-sm font-semibold text-primary">ចាប់ផ្តើមចលនាសាកល្បង</button>}
          </div>
        </div>}
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        {(step < 3 || scan === "done") && <button onClick={next} className="rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-sm">{step === 3 ? "បញ្ចប់ការសាកល្បង" : "បន្តទៅជំហានបន្ទាប់"}</button>}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="grid gap-2"><Label>{label}</Label>{children}</div>;
}

function Notice({ children }: { children: React.ReactNode }) {
  return <div className="flex items-start gap-2 rounded-xl bg-muted/70 p-3 text-xs leading-5 text-muted-foreground"><ShieldAlert className="mt-0.5 size-4 shrink-0 text-primary" />{children}</div>;
}
