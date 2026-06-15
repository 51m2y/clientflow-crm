"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppStore } from "@/store/useAppStore";

export function AIAssistantPanel() {
  const { aiPanelOpen, setAiPanelOpen, selectedLead } = useAppStore();
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [typing, setTyping] = useState(false);
  if (!aiPanelOpen) return null;
  const ask = () => {
    setTyping(true);
    setTimeout(() => {
      const q = question.toLowerCase();
      setAnswer(
        q.includes("follow up")
          ? "Based on the lead's engagement pattern, Tuesday morning is the optimal time to reach out."
          : q.includes("proposal")
            ? "Your last proposal for a similar hotel chain closed at K28,000. Consider anchoring at K38,000."
            : q.includes("competitor")
              ? "This company was previously using a local agency. Emphasise your reporting and analytics."
              : "I recommend scheduling a discovery call to better understand their Q3 priorities."
      );
      setTyping(false);
    }, 1200);
  };
  return (
    <aside className="fixed right-0 top-0 z-50 h-screen w-full max-w-sm border-l border-cf-border bg-white p-5 shadow-soft dark:border-cf-dark-border dark:bg-cf-dark-surface">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">ClientFlow AI</h2>
        <Button variant="ghost" size="icon" onClick={() => setAiPanelOpen(false)} aria-label="Close AI panel">
          <X className="h-4 w-4" />
        </Button>
      </div>
      <p className="mt-2 text-sm text-cf-muted dark:text-cf-dark-muted">For selected lead: {selectedLead ? `${selectedLead.name} - ${selectedLead.company}` : "Chipo Mutale - African Sun Hotels"}</p>
      <div className="my-5 space-y-4 border-y border-cf-border py-5 text-sm dark:border-cf-dark-border">
        <Insight title="Lead Score: 91/100" body="High conversion probability" />
        <Insight title="Last contacted: 4 days ago" body="Follow-up recommended today" />
        <Insight title="Similar deals closed after a live demo call" body="Use the agency reporting case study." />
        <Insight title="Hotel sector budgets finalise end of Q2" body="Act before budget approval closes." />
      </div>
      <div className="space-y-2">
        {["Schedule Follow-up", "Send Proposal Template", "Mark as Priority Deal"].map((label) => (
          <Button key={label} variant="outline" className="w-full justify-start">
            {label}
          </Button>
        ))}
      </div>
      <div className="mt-5 space-y-3">
        <Input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask ClientFlow AI..." />
        <Button onClick={ask} className="w-full">
          Ask
        </Button>
        <div aria-live="polite" className="min-h-12 text-sm text-cf-muted dark:text-cf-dark-muted">
          {typing ? "Typing..." : answer}
        </div>
      </div>
    </aside>
  );
}

function Insight({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <p className="font-semibold text-cf-text dark:text-cf-dark-text">{title}</p>
      <p className="text-cf-muted dark:text-cf-dark-muted">{body}</p>
    </div>
  );
}
