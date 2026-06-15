"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAppStore } from "@/store/useAppStore";

export default function MessagesPage() {
  const { messages, sendMessage } = useAppStore();
  const [activeId, setActiveId] = useState(messages[0]?.id);
  const [text, setText] = useState("");
  const active = messages.find((message) => message.id === activeId) ?? messages[0];
  const unread = messages.filter((message) => message.unread).length;
  return (
    <AppLayout>
      <div className="mb-6"><p className="text-sm text-cf-muted">Dashboard &gt; Messages</p><h1 className="text-2xl font-semibold">Messages Center</h1><p className="text-sm text-cf-muted">{unread} unread messages</p></div>
      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <Card className="p-2">{messages.map((message) => <button key={message.id} onClick={() => setActiveId(message.id)} className={`flex w-full gap-3 rounded-md p-3 text-left hover:bg-cf-blue-light dark:hover:bg-cf-dark-border ${activeId === message.id ? "bg-cf-blue-light dark:bg-cf-dark-border" : ""}`}><span className="grid h-10 w-10 place-items-center rounded-full bg-cf-blue text-xs font-semibold text-white">{message.avatar}</span><span className="min-w-0 flex-1"><span className="block font-medium">{message.from}</span><span className="block truncate text-sm text-cf-muted">{message.thread.at(-1)?.text}</span></span>{message.unread ? <span className="mt-2 h-2 w-2 rounded-full bg-cf-blue" /> : null}</button>)}</Card>
        <Card className="flex min-h-[620px] flex-col"><div className="border-b border-cf-border pb-4 dark:border-cf-dark-border"><h2 className="font-semibold">{active?.from}</h2><p className="text-sm text-cf-muted">{active?.time}</p></div><div className="flex-1 space-y-3 overflow-auto py-4">{active?.thread.map((item, index) => <div key={`${item.time}-${index}`} className={`max-w-[78%] rounded-lg px-4 py-2 text-sm ${item.sender === "Demo User" ? "ml-auto bg-cf-blue text-white" : "bg-gray-100 dark:bg-cf-dark-bg"}`}><p>{item.text}</p><p className="mt-1 text-xs opacity-70">{item.time}</p></div>)}</div><div className="flex gap-2 border-t border-cf-border pt-4 dark:border-cf-dark-border"><textarea value={text} onChange={(event) => setText(event.target.value)} className="min-h-12 flex-1 rounded-md border border-cf-border p-3 dark:border-cf-dark-border dark:bg-cf-dark-bg" placeholder="Write a reply..." /><Button onClick={() => { if (text && active) sendMessage(active.id, text); setText(""); }}><Send className="h-4 w-4" /></Button></div></Card>
      </div>
    </AppLayout>
  );
}
