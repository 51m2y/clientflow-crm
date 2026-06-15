import Link from "next/link";
import { ArrowRight, BarChart3, Bot, Check, KanbanSquare, MessageSquare, Smartphone, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const features = [
  ["Pipeline Management", KanbanSquare],
  ["Lead Tracking", Users],
  ["Team Collaboration", MessageSquare],
  ["Analytics", BarChart3],
  ["AI Insights", Bot],
  ["Mobile Ready", Smartphone]
];

export default function LandingPage() {
  return (
    <main className="bg-white text-cf-text">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-cf-blue text-white">CF</span>
          ClientFlow CRM
        </Link>
        <div className="hidden items-center gap-6 text-sm text-cf-muted md:flex">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#about">About</a>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/login">
            <Button variant="ghost">Log In</Button>
          </Link>
          <Link href="/signup">
            <Button>Start Free Trial</Button>
          </Link>
        </div>
      </nav>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-normal sm:text-6xl">Close More Deals. From Anywhere.</h1>
          <p className="mt-5 max-w-2xl text-lg text-cf-muted">Manage leads, grow relationships, and close more deals with the CRM built for teams that move fast.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/signup">
              <Button>Start Free Trial</Button>
            </Link>
            <Link href="/login">
              <Button variant="outline">
                View Demo <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
        <div className="rounded-lg border border-cf-border bg-cf-bg p-4 shadow-soft">
          <div className="rounded-md bg-white p-4">
            <div className="grid gap-3 sm:grid-cols-3">
              {["K31,200 Revenue", "47 Leads", "34% Conversion"].map((item) => (
                <div key={item} className="rounded-md border border-cf-border p-4 text-sm font-semibold">{item}</div>
              ))}
            </div>
            <div className="mt-4 grid gap-3 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="h-56 rounded-md border border-cf-border bg-[linear-gradient(180deg,#EFF6FF,#FFFFFF)] p-4">
                <div className="h-full rounded-md border border-dashed border-blue-200" />
              </div>
              <div className="space-y-3">
                {["Chipo Mutale", "Grace Phiri", "Mwila Banda", "Brian Daka"].map((lead) => (
                  <div key={lead} className="rounded-md border border-cf-border p-3 text-sm">{lead}<span className="float-right text-cf-blue">K</span></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="border-y border-cf-border bg-cf-bg py-4 text-center text-sm font-medium text-cf-muted">Trusted by 500+ growing businesses across Africa</div>
      <section id="features" className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-3xl font-semibold">Everything a fast sales team needs</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map(([label, Icon]) => (
            <Card key={label as string}>
              <Icon className="h-5 w-5 text-cf-blue" />
              <h3 className="mt-4 font-semibold">{label as string}</h3>
              <p className="mt-2 text-sm text-cf-muted">A polished workflow designed for agencies, consultants, and growing B2B teams.</p>
            </Card>
          ))}
        </div>
      </section>
      <section className="bg-cf-bg py-16">
        <div className="mx-auto max-w-6xl rotate-[-1deg] rounded-lg border border-cf-border bg-white p-6 shadow-soft">
          <div className="grid gap-4 md:grid-cols-4">
            {["Revenue vs Target", "Lead Sources", "Pipeline Value", "Upcoming Tasks"].map((item) => (
              <div key={item} className="h-36 rounded-md border border-cf-border p-4 text-sm font-semibold">{item}</div>
            ))}
          </div>
        </div>
      </section>
      <section id="pricing" className="mx-auto max-w-7xl px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold">Pricing</h2>
          <span className="rounded-full bg-green-50 px-3 py-1 text-sm text-cf-green">Annual saves 20%</span>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            ["Starter", "K299/mo"],
            ["Growth", "K599/mo"],
            ["Enterprise", "K999/mo"]
          ].map(([plan, price]) => (
            <Card key={plan} className={plan === "Growth" ? "border-cf-blue" : ""}>
              <h3 className="text-xl font-semibold">{plan}</h3>
              <p className="mt-2 text-3xl font-bold">{price}</p>
              <ul className="mt-5 space-y-2 text-sm text-cf-muted">
                {["Lead management", "Team workflows", "Analytics dashboards"].map((item) => (
                  <li key={item} className="flex gap-2"><Check className="h-4 w-4 text-cf-green" /> {item}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>
      <section id="about" className="bg-cf-bg py-16">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 md:grid-cols-3">
          {["Apex Agency helped us tighten every follow-up.", "The pipeline view changed how our reps sell.", "ClientFlow gives our directors clean forecasts."].map((quote, index) => (
            <Card key={quote}>
              <p className="text-sm text-cf-muted">&ldquo;{quote}&rdquo;</p>
              <p className="mt-4 font-semibold">{["ZamTech Solutions", "Copper Belt Mining", "First National Bank ZM"][index]}</p>
            </Card>
          ))}
        </div>
      </section>
      <section className="px-4 py-16 text-center">
        <h2 className="text-3xl font-semibold">Start your free 14-day trial.</h2>
        <p className="mt-2 text-cf-muted">No credit card required.</p>
        <Link href="/signup" className="mt-6 inline-block">
          <Button>Start Free Trial</Button>
        </Link>
      </section>
      <footer className="border-t border-cf-border px-4 py-8 text-center text-sm text-cf-muted">Copyright 2026 ClientFlow CRM. Built for Apex Agency, Lusaka.</footer>
    </main>
  );
}
