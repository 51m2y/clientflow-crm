"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (data.get("password") !== data.get("confirm")) return setError("Passwords must match");
    sessionStorage.removeItem("cf-onboarded");
    router.push("/onboarding");
  };
  return (
    <main className="grid min-h-screen place-items-center bg-cf-bg px-4">
      <Card className="w-full max-w-md">
        <div className="mb-6 text-center">
          <span className="mx-auto grid h-10 w-10 place-items-center rounded-md bg-cf-blue font-bold text-white">CF</span>
          <h1 className="mt-4 text-2xl font-semibold">Create your workspace</h1>
          <p className="mt-1 text-sm text-cf-muted">Start your ClientFlow trial.</p>
        </div>
        <form onSubmit={submit} className="space-y-3">
          {["Full Name", "Company Name", "Email"].map((label) => <Field key={label} label={label} name={label.toLowerCase().replaceAll(" ", "-")} />)}
          <Field label="Password" name="password" type="password" />
          <Field label="Confirm Password" name="confirm" type="password" />
          {error ? <p className="text-sm text-cf-red">{error}</p> : null}
          <Button className="w-full">Create Account</Button>
          <p className="text-center text-sm text-cf-muted">Already have an account? <Link href="/login" className="text-cf-blue">Log in</Link></p>
        </form>
      </Card>
    </main>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <Input required name={name} type={type} className="mt-1" />
    </label>
  );
}
