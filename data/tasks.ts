import type { Task } from "@/types";

export const mockTasks: Task[] = [
  { id: "t1", title: "Follow up with Chipo Mutale re: proposal", description: "She requested revised pricing on the Enterprise plan.", dueDate: "2026-06-09", priority: "High", status: "Pending", assignedTo: "Natasha B.", relatedLead: "5" },
  { id: "t2", title: "Send contract to Patrick Nkosi", description: "Deal closed - legal to review first.", dueDate: "2026-06-08", priority: "High", status: "Pending", assignedTo: "Chanda M.", relatedLead: "6" },
  { id: "t3", title: "Onboarding call - Mutinta Chileshe", description: "30-min Zoom, send calendar invite.", dueDate: "2026-06-10", priority: "Medium", status: "Pending", assignedTo: "Natasha B.", relatedLead: null },
  { id: "t4", title: "Cold email batch - manufacturing sector", description: "20 contacts from Lusakabiz.com directory.", dueDate: "2026-06-12", priority: "Low", status: "Pending", assignedTo: "Kelvin D.", relatedLead: null },
  { id: "t5", title: "Update pitch deck for Q3", description: "Add new case studies and testimonials.", dueDate: "2026-06-06", priority: "Medium", status: "Completed", assignedTo: "Chanda M.", relatedLead: null }
];
