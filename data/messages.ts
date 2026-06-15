import type { Message } from "@/types";

export const mockMessages: Message[] = [
  {
    id: "m1",
    from: "Natasha Banda",
    avatar: "NB",
    time: "10:32 AM",
    unread: true,
    thread: [
      { sender: "Natasha Banda", text: "Hey - just got off the phone with Chipo. She wants revised pricing by EOD.", time: "10:32 AM" },
      { sender: "Demo User", text: "On it. Will send her a new proposal within the hour.", time: "10:35 AM" }
    ]
  },
  {
    id: "m2",
    from: "Kelvin Daka",
    avatar: "KD",
    time: "09:15 AM",
    unread: true,
    thread: [{ sender: "Kelvin Daka", text: "Brian Daka at Lusaka Properties is very warm - I think he is ready to move to Qualified.", time: "09:15 AM" }]
  },
  {
    id: "m3",
    from: "Chanda Mwila",
    avatar: "CM",
    time: "Yesterday",
    unread: false,
    thread: [{ sender: "Chanda Mwila", text: "Great Q2 everyone. We hit K127,400 in closed revenue. Details in the analytics tab.", time: "Yesterday" }]
  }
];
