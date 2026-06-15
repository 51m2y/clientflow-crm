import type { Client } from "@/types";

export const mockClients: Client[] = [
  { id: "c1", name: "Patrick Nkosi", company: "Ndola Cement Ltd", industry: "Manufacturing", email: "pnkosi@ndolacement.zm", phone: "+260 95 666 7788", status: "Active", value: 18000, since: "2025-11-01", assignedTo: "Chanda M." },
  { id: "c2", name: "Mutinta Chileshe", company: "First National Bank ZM", industry: "Finance", email: "m.chileshe@fnbzm.com", phone: "+260 97 123 4567", status: "Active", value: 45000, since: "2024-03-15", assignedTo: "Natasha B." },
  { id: "c3", name: "Lemmy Kapasa", company: "Zambia Breweries", industry: "FMCG", email: "lkapasa@zambrew.zm", phone: "+260 96 234 5678", status: "Active", value: 28000, since: "2025-01-20", assignedTo: "Chanda M." },
  { id: "c4", name: "Grace Tembo", company: "Shoprite Zambia", industry: "Retail", email: "gtembo@shoprite.zm", phone: "+260 95 345 6789", status: "Inactive", value: 12000, since: "2024-08-10", assignedTo: "Kelvin D." }
];
