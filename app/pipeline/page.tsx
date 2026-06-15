"use client";

import { DndContext, DragEndEvent, useDraggable, useDroppable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { Bot, GripVertical, Pencil, Trash2 } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { stages, useAppStore } from "@/store/useAppStore";
import { cn, formatCurrency, formatDate } from "@/utils/helpers";
import type { Lead, LeadStatus, Stage } from "@/types";

export default function PipelinePage() {
  const { leads, moveCard, deleteLead, setSelectedLead, setAiPanelOpen } = useAppStore();
  const onDragEnd = async (event: DragEndEvent) => {
    const id = String(event.active.id);
    const over = event.over?.id as LeadStatus | undefined;
    if (over) {
      moveCard(id, over);
      if (over === "Closed Won") {
        const confetti = (await import("canvas-confetti")).default;
        confetti({ particleCount: 80, spread: 60 });
      }
    }
  };
  return (
    <AppLayout>
      <div className="mb-6"><p className="text-sm text-cf-muted">Dashboard &gt; Pipeline</p><h1 className="text-2xl font-semibold">Sales Pipeline</h1></div>
      <DndContext onDragEnd={onDragEnd}>
        <div className="grid auto-cols-[290px] grid-flow-col gap-4 overflow-x-auto pb-4">
          {stages.map((stage) => (
            <PipelineColumn key={stage.id} stage={stage} leads={leads.filter((lead) => lead.status === stage.id)} onDelete={deleteLead} onInsights={(lead) => { setSelectedLead(lead); setAiPanelOpen(true); }} />
          ))}
        </div>
      </DndContext>
    </AppLayout>
  );
}

function PipelineColumn({ stage, leads, onDelete, onInsights }: { stage: Stage; leads: Lead[]; onDelete: (id: string) => void; onInsights: (lead: Lead) => void }) {
  const { setNodeRef, isOver } = useDroppable({ id: stage.id });
  return (
    <div ref={setNodeRef} className={cn("rounded-lg border border-cf-border bg-gray-50 p-3 transition dark:border-cf-dark-border dark:bg-cf-dark-surface/60", isOver && "border-cf-blue bg-cf-blue-light dark:border-cf-blue dark:bg-cf-dark-border")}>
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h2 className="font-semibold">{stage.title}</h2>
          <p className="text-xs text-cf-muted">{leads.length} cards - {formatCurrency(leads.reduce((sum, lead) => sum + lead.value, 0))}</p>
        </div>
        <Button variant="ghost" size="icon">+</Button>
      </div>
      <div className="min-h-40 space-y-3">
        {leads.map((lead) => (
          <PipelineCard key={lead.id} lead={lead} onDelete={onDelete} onInsights={onInsights} />
        ))}
      </div>
    </div>
  );
}

function PipelineCard({ lead, onDelete, onInsights }: { lead: Lead; onDelete: (id: string) => void; onInsights: (lead: Lead) => void }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: lead.id });
  const style = {
    transform: CSS.Translate.toString(transform)
  };
  return (
    <div ref={setNodeRef} style={style} className={cn(isDragging && "relative z-30 opacity-70")}>
      <Card className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold">{lead.name}</h3>
            <p className="text-sm text-cf-muted">{lead.company}</p>
          </div>
          <button className="rounded-md p-1 text-cf-muted hover:bg-cf-blue-light hover:text-cf-blue dark:text-cf-dark-muted dark:hover:bg-cf-dark-border" aria-label={`Drag ${lead.name}`} {...attributes} {...listeners}>
            <GripVertical className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-3 flex items-center justify-between text-sm">
          <Badge className="bg-cf-blue-light text-cf-blue">{formatCurrency(lead.value)}</Badge>
          <span className="grid h-7 w-7 place-items-center rounded-full bg-gray-100 text-xs dark:bg-cf-dark-border">{lead.assignedTo.slice(0, 1)}</span>
        </div>
        <p className="mt-2 text-xs text-cf-muted">Last contact {formatDate(lead.lastContact)}</p>
        <div className="mt-3 flex gap-1 opacity-80">
          <Button variant="ghost" size="icon"><Pencil className="h-3 w-3" /></Button>
          <Button variant="ghost" size="icon" onClick={() => onInsights(lead)}><Bot className="h-3 w-3" /></Button>
          <Button variant="ghost" size="icon" onClick={() => onDelete(lead.id)}><Trash2 className="h-3 w-3" /></Button>
        </div>
      </Card>
    </div>
  );
}
