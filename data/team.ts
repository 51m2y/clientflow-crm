import type { TeamMember } from "@/types";

export const mockTeam: TeamMember[] = [
  { id: "u1", name: "Chanda Mwila", role: "Sales Director", email: "chanda@apexagency.zm", avatar: "CM", status: "online" },
  { id: "u2", name: "Natasha Banda", role: "Account Manager", email: "natasha@apexagency.zm", avatar: "NB", status: "online" },
  { id: "u3", name: "Kelvin Daka", role: "Sales Rep", email: "kelvin@apexagency.zm", avatar: "KD", status: "away" },
  { id: "u4", name: "Grace Phiri", role: "Marketing Lead", email: "grace@apexagency.zm", avatar: "GP", status: "offline" },
  { id: "u5", name: "Brian Tembo", role: "Sales Rep", email: "brian@apexagency.zm", avatar: "BT", status: "online" },
  { id: "u6", name: "Demo User", role: "Admin", email: "demo@clientflow.io", avatar: "DU", status: "online" }
];
