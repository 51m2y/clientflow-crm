export type LeadStatus =
  | "New Lead"
  | "Contacted"
  | "Qualified"
  | "Proposal Sent"
  | "Negotiation"
  | "Closed Won"
  | "Closed Lost";

export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: LeadStatus;
  value: number;
  assignedTo: string;
  source: string;
  lastContact: string;
  tags: string[];
  notes?: string;
}

export interface Client {
  id: string;
  name: string;
  company: string;
  industry: string;
  email: string;
  phone: string;
  status: "Active" | "Inactive";
  value: number;
  since: string;
  assignedTo: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: "High" | "Medium" | "Low";
  status: "Pending" | "In Progress" | "Completed";
  assignedTo: string;
  relatedLead: string | null;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  avatar: string;
  status: "online" | "away" | "offline";
}

export interface Stage {
  id: LeadStatus;
  title: LeadStatus;
}

export interface MessageThread {
  sender: string;
  text: string;
  time: string;
}

export interface Message {
  id: string;
  from: string;
  avatar: string;
  time: string;
  unread: boolean;
  thread: MessageThread[];
}
