import type { Lead } from "@/types";

export const mockLeads: Lead[] = [
  { id: "1", name: "Mwila Banda", company: "ZamTech Solutions", email: "mwila@zamtech.zm", phone: "+260 97 111 2233", status: "Qualified", value: 8500, assignedTo: "Chanda M.", source: "LinkedIn", lastContact: "2026-06-01", tags: ["Enterprise", "Hot"] },
  { id: "2", name: "Grace Phiri", company: "Copper Belt Mining", email: "grace@cbmining.zm", phone: "+260 96 222 3344", status: "Proposal Sent", value: 22000, assignedTo: "Natasha B.", source: "Referral", lastContact: "2026-05-28", tags: ["Enterprise"] },
  { id: "3", name: "Tendai Moyo", company: "Savanna Logistics", email: "t.moyo@savanna.co.zm", phone: "+260 95 333 4455", status: "Contacted", value: 4200, assignedTo: "Chanda M.", source: "Website", lastContact: "2026-05-30", tags: ["SME"] },
  { id: "4", name: "Brian Daka", company: "Lusaka Properties", email: "b.daka@lprop.zm", phone: "+260 97 444 5566", status: "New Lead", value: 12000, assignedTo: "Kelvin D.", source: "Cold Email", lastContact: "2026-06-03", tags: ["Warm"] },
  { id: "5", name: "Chipo Mutale", company: "African Sun Hotels", email: "cmutale@africansun.zm", phone: "+260 96 555 6677", status: "Negotiation", value: 35000, assignedTo: "Natasha B.", source: "LinkedIn", lastContact: "2026-06-02", tags: ["Enterprise", "Hot"] },
  { id: "6", name: "Patrick Nkosi", company: "Ndola Cement Ltd", email: "pnkosi@ndolacement.zm", phone: "+260 95 666 7788", status: "Closed Won", value: 18000, assignedTo: "Chanda M.", source: "Referral", lastContact: "2026-05-20", tags: ["Won"] },
  { id: "7", name: "Thandiwe Lungu", company: "Victoria Falls Tours", email: "tl@vftours.zm", phone: "+260 97 777 8899", status: "Closed Lost", value: 6500, assignedTo: "Kelvin D.", source: "Website", lastContact: "2026-05-15", tags: ["Lost"] },
  { id: "8", name: "Joseph Mwamba", company: "Kafue Textiles", email: "jmwamba@kafuetex.zm", phone: "+260 96 888 9900", status: "Qualified", value: 9800, assignedTo: "Natasha B.", source: "Cold Email", lastContact: "2026-06-04", tags: ["Warm"] }
];
