"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [invites, setInvites] = useState<string[]>([]);
  const done = () => {
    sessionStorage.setItem("cf-onboarded", "true");
    router.push("/dashboard");
  };
  return (
    <main className="grid min-h-screen place-items-center bg-cf-bg px-4">
      <Card className="w-full max-w-2xl">
        <div className="mb-6">
          <p className="text-sm font-medium text-cf-blue">Step {step} of 3</p>
          <div className="mt-2 h-2 rounded-full bg-gray-100"><div className="h-2 rounded-full bg-cf-blue transition-all" style={{ width: `${(step / 3) * 100}%` }} /></div>
        </div>
        {step === 1 ? (
          <section className="space-y-4">
            <h1 className="text-2xl font-semibold">Set up your workspace</h1>
            <label className="block text-sm font-medium">Company name<Input className="mt-1" defaultValue="Apex Agency" /></label>
            <label className="block text-sm font-medium">Industry<select className="mt-1 h-10 w-full rounded-md border border-cf-border px-3"><option>Digital Marketing & Web Development</option><option>Finance</option><option>Manufacturing</option></select></label>
            <label className="block text-sm font-medium">Team size<select className="mt-1 h-10 w-full rounded-md border border-cf-border px-3"><option>6-20</option><option>1</option><option>2-5</option><option>20+</option></select></label>
            <Button onClick={() => setStep(2)}>Continue</Button>
          </section>
        ) : null}
        {step === 2 ? (
          <section className="space-y-4">
            <h1 className="text-2xl font-semibold">Invite your team</h1>
            <div className="flex gap-2"><Input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="teammate@apexagency.zm" /><Button onClick={() => { if (email) setInvites([...invites, email]); setEmail(""); }}><Plus className="h-4 w-4" /> Add</Button></div>
            <div className="flex flex-wrap gap-2">{invites.map((invite) => <span key={invite} className="rounded-full bg-cf-blue-light px-3 py-1 text-sm text-cf-blue">{invite} <X className="inline h-3 w-3" /></span>)}</div>
            <div className="flex gap-3"><Button onClick={() => setStep(3)}>Continue</Button><Button variant="ghost" onClick={() => setStep(3)}>Skip for now</Button></div>
          </section>
        ) : null}
        {step === 3 ? (
          <section className="space-y-4">
            <h1 className="text-2xl font-semibold">Import your first lead</h1>
            <div className="grid gap-3 sm:grid-cols-2"><Input placeholder="Name" /><Input placeholder="Company" /><Input placeholder="Email" /><Input placeholder="Value" /></div>
            <div className="flex flex-wrap gap-3"><Button onClick={done}>Add Lead</Button><Button variant="ghost" onClick={done}>Skip - I will do this later</Button></div>
            <p className="text-sm text-cf-muted">You are all set. Go to Dashboard when ready.</p>
          </section>
        ) : null}
      </Card>
    </main>
  );
}
