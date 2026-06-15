"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  return (
    <main className="grid min-h-screen place-items-center bg-cf-bg px-4">
      <Card className="w-full max-w-md">
        <h1 className="text-2xl font-semibold">Reset password</h1>
        <p className="mt-2 text-sm text-cf-muted">Enter your email and we will send reset instructions.</p>
        <label className="mt-6 block text-sm font-medium">Email<Input className="mt-1" placeholder="demo@clientflow.io" /></label>
        <Button className="mt-4 w-full" onClick={() => setSent(true)}>Send Reset Link</Button>
        {sent ? <p aria-live="polite" className="mt-3 text-sm text-cf-green">Reset link sent.</p> : null}
        <Link href="/login" className="mt-4 block text-center text-sm text-cf-blue">Back to login</Link>
      </Card>
    </main>
  );
}
