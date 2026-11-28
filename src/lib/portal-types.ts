export type MemberRole = "staff" | "guest_leader" | "yacht_rep";

export type CharterView = {
  reference: string;
  yachtName: string;
  route: string;
  embarkationPort: string;
  startDate: string;
  endDate: string;
  guestName: string;
  brokerName: string;
  // Only present for staff and guest_leader (RLS returns nothing for yacht_rep)
  private?: {
    confirmedOn: string;
    currency: string;
    total: number;
    deposit: number;
    depositNote: string;
    balance: number;
    balanceNote: string;
  };
  documents?: { title: string; url: string }[];
  preferenceFormCompleted?: boolean;
};

export type ChatMessage = { id: string; author: string; roleLabel: string; body: string; mine: boolean; createdAt: string };
export type Note = { id: string; category: string; body: string };
