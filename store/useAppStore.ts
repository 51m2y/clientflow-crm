"use client";

import { create } from "zustand";
import { mockLeads } from "@/data/leads";
import { mockTasks } from "@/data/tasks";
import { mockMessages } from "@/data/messages";
import type { Lead, LeadStatus, Message, Stage, Task } from "@/types";

interface AppStore {
  leads: Lead[];
  addLead: (lead: Lead) => void;
  updateLead: (id: string, updates: Partial<Lead>) => void;
  deleteLead: (id: string) => void;
  pipelineStages: Stage[];
  moveCard: (leadId: string, toStage: LeadStatus) => void;
  tasks: Task[];
  addTask: (task: Task) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  messages: Message[];
  sendMessage: (id: string, text: string) => void;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  aiPanelOpen: boolean;
  setAiPanelOpen: (open: boolean) => void;
  selectedLead: Lead | null;
  setSelectedLead: (lead: Lead | null) => void;
}

export const stages: Stage[] = [
  { id: "New Lead", title: "New Lead" },
  { id: "Contacted", title: "Contacted" },
  { id: "Qualified", title: "Qualified" },
  { id: "Proposal Sent", title: "Proposal Sent" },
  { id: "Negotiation", title: "Negotiation" },
  { id: "Closed Won", title: "Closed Won" },
  { id: "Closed Lost", title: "Closed Lost" }
];

export const useAppStore = create<AppStore>((set) => ({
  leads: mockLeads,
  addLead: (lead) => set((state) => ({ leads: [lead, ...state.leads] })),
  updateLead: (id, updates) => set((state) => ({ leads: state.leads.map((lead) => (lead.id === id ? { ...lead, ...updates } : lead)) })),
  deleteLead: (id) => set((state) => ({ leads: state.leads.filter((lead) => lead.id !== id) })),
  pipelineStages: stages,
  moveCard: (leadId, toStage) => set((state) => ({ leads: state.leads.map((lead) => (lead.id === leadId ? { ...lead, status: toStage } : lead)) })),
  tasks: mockTasks,
  addTask: (task) => set((state) => ({ tasks: [task, ...state.tasks] })),
  updateTask: (id, updates) => set((state) => ({ tasks: state.tasks.map((task) => (task.id === id ? { ...task, ...updates } : task)) })),
  toggleTask: (id) =>
    set((state) => ({
      tasks: state.tasks.map((task) => (task.id === id ? { ...task, status: task.status === "Completed" ? "Pending" : "Completed" } : task))
    })),
  deleteTask: (id) => set((state) => ({ tasks: state.tasks.filter((task) => task.id !== id) })),
  messages: mockMessages,
  sendMessage: (id, text) =>
    set((state) => ({
      messages: state.messages.map((message) =>
        message.id === id ? { ...message, thread: [...message.thread, { sender: "Demo User", text, time: "Now" }] } : message
      )
    })),
  sidebarCollapsed: false,
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  commandOpen: false,
  setCommandOpen: (open) => set({ commandOpen: open }),
  aiPanelOpen: false,
  setAiPanelOpen: (open) => set({ aiPanelOpen: open }),
  selectedLead: null,
  setSelectedLead: (lead) => set({ selectedLead: lead })
}));
