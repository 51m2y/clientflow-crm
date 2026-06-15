"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const submit = () => {
    if (!email || !password) return setError("Please fill in all required fields");
    const onboarded = sessionStorage.getItem("cf-onboarded");
    router.push(onboarded ? "/dashboard" : "/onboarding");
  };
  const demo = () => {
    setEmail("demo@clientflow.io");
    setPassword("demo1234");
    sessionStorage.setItem("cf-onboarded", "true");
    router.push("/dashboard");
  };
  return (
    <AuthShell title="Welcome back" subtitle="Demo company: Apex Agency - Lusaka, Zambia">
      <label className="text-sm font-medium">Email</label>
      <Input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="demo@clientflow.io" />
      <label className="text-sm font-medium">Password</label>
      <Input value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="demo1234" />
      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" /> Remember me</label>
        <Link href="/forgot-password" className="text-cf-blue">Forgot password?</Link>
      </div>
      {error ? <p className="text-sm text-cf-red">{error}</p> : null}
      <Button className="w-full" onClick={submit}>Log In</Button>
      <div className="flex items-center gap-3 text-xs text-cf-muted"><span className="h-px flex-1 bg-cf-border" />or<span className="h-px flex-1 bg-cf-border" /></div>
      <Button variant="outline" className="w-full" onClick={demo}>Try Demo Account</Button>
      <p className="text-center text-sm text-cf-muted">Do not have an account? <Link href="/signup" className="text-cf-blue">Sign up</Link></p>
    </AuthShell>
  );
}

function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <main className="grid min-h-screen place-items-center bg-cf-bg px-4">
      <Card className="w-full max-w-md">
        <div className="mb-6 text-center">
          <span className="mx-auto grid h-10 w-10 place-items-center rounded-md bg-cf-blue font-bold text-white">CF</span>
          <h1 className="mt-4 text-2xl font-semibold">{title}</h1>
          <p className="mt-1 text-sm text-cf-muted">{subtitle}</p>
        </div>
        <div className="space-y-3">{children}</div>
      </Card>
    </main>
  );
}
