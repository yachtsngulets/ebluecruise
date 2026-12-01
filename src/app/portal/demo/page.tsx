import type { Metadata } from "next";
import { PortalScreen } from "@/components/portal/PortalScreen";
import type { CharterView, ChatMessage, MemberRole, Note } from "@/lib/portal-types";

// Authenticated, per-user page: render on every request.
export const instant = false;

export const metadata: Metadata = { title: "Charter Portal Demo", robots: { index: false, follow: false } };

// Demo data only. The real portal loads this from Supabase, and Row Level Security
// decides what each role receives.
const charter: CharterView = {
  reference: "EBC-DEMO",
  yachtName: "M/Y Adriatic Pearl",
  route: "Split → Dubrovnik",
  embarkationPort: "ACI Marina Split",
  startDate: "2026-08-12",
  endDate: "2026-08-19",
  guestName: "Mr. John Doe",
  brokerName: "Barış (ebluecruise.com)",
  private: {
    confirmedOn: "2026-03-02",
    currency: "EUR",
    total: 14000,
    deposit: 7000,
    depositNote: "Paid, Bank",
    balance: 7000,
    balanceNote: "Due at check-in",
  },
  documents: [{ title: "Charter Agreement", url: "#" }],
  preferenceFormCompleted: true,
};

const messages = (me: string): ChatMessage[] =>
  [
    { id: "1", author: "ebluecruise.com", roleLabel: "Broker", body: "Welcome Mr. John! I have added Captain Luka from M/Y Adriatic Pearl to this chat." },
    { id: "2", author: "Capt. Luka", roleLabel: "Yacht Manager", body: "Dobro došli! We are looking forward to welcoming you aboard in Split." },
    { id: "3", author: "John Doe", roleLabel: "Guest", body: "Hi team, we have a guest with a severe gluten allergy. Is the chef notified?" },
    { id: "4", author: "Capt. Luka", roleLabel: "Yacht Manager", body: "Yes John, Chef Marco reviewed your preference form. Gluten-free items are fully stocked." },
  ].map((m) => ({ ...m, mine: m.roleLabel === me, createdAt: "" }));

const notes: Note[] = [
  { id: "1", category: "FLIGHT & TRANSFER", body: "Arrival: SPU Airport @ 14:15\nTransfer booked via ebluecruise.com" },
  { id: "2", category: "DIETARY & ALLERGIES", body: "Guest #3 (Sarah): Gluten-Free\nChef Marco confirmed GF menu" },
  { id: "3", category: "ROUTE HIGHLIGHTS", body: "Hvar & Vis confirmed for Days 2 & 3" },
  { id: "4", category: "MEETING POINT", body: "ACI Marina Split Pier 4, Gate B" },
];

export default async function PortalDemo({ searchParams }: PageProps<"/portal/demo">) {
  const { as } = await searchParams;
  const role: MemberRole = as === "yacht" ? "yacht_rep" : as === "staff" ? "staff" : "guest_leader";

  // Mirror what RLS returns: the yacht representative gets no private data or documents.
  const view: CharterView =
    role === "yacht_rep" ? { ...charter, private: undefined, documents: undefined, preferenceFormCompleted: undefined } : charter;
  const me = role === "yacht_rep" ? "Yacht Manager" : role === "staff" ? "Broker" : "Guest";
  const name = role === "yacht_rep" ? "Capt. Luka" : role === "staff" ? "Barış" : "Mr. John Doe";

  return <PortalScreen role={role} userName={name} charter={view} messages={messages(me)} notes={notes} />;
}
