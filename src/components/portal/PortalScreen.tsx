import type { CharterView, ChatMessage, MemberRole, Note } from "@/lib/portal-types";

const money = (n: number, c: string) => new Intl.NumberFormat("en-GB", { style: "currency", currency: c, maximumFractionDigits: 0 }).format(n);
const day = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const roleName: Record<MemberRole, string> = { staff: "Broker", guest_leader: "Guest", yacht_rep: "Yacht Manager" };

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5">
      <h2 className="mb-4 border-b-2 border-sea-500 pb-2 text-sm font-bold uppercase tracking-wider text-sea-900">{title}</h2>
      {children}
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="mb-2 text-sm">
      <p className="font-semibold text-slate-600">{label}</p>
      <p>{value}</p>
    </div>
  );
}

export function PortalScreen({
  role,
  userName,
  charter,
  messages,
  notes,
}: {
  role: MemberRole;
  userName: string;
  charter: CharterView;
  messages: ChatMessage[];
  notes: Note[];
}) {
  const p = charter.private;
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="flex items-center justify-between bg-sea-900 px-6 py-4 text-white">
        <p className="text-lg font-bold">ebluecruise.com | Charter Portal</p>
        <p className="text-sm text-white/80">
          Role: {roleName[role]} ({userName}) | <a href="/portal/logout" className="hover:text-sun-400">Logout</a>
        </p>
      </header>

      <div className="mx-auto grid max-w-[1400px] gap-4 p-4 lg:grid-cols-[300px_1fr_320px]">
        <div className="space-y-4">
          <Card title="Charter Overview">
            <Row label="Yacht Name" value={charter.yachtName} />
            <Row label="Route" value={charter.route} />
            <Row label="Dates" value={`${day(charter.startDate)} – ${day(charter.endDate)}`} />
            <Row label="Embarkation" value={charter.embarkationPort} />
            <Row label="Guest" value={charter.guestName} />
            <Row label="Broker" value={charter.brokerName} />
            {p && <Row label="Confirmed On" value={day(p.confirmedOn)} />}
          </Card>

          {charter.documents && (
            <Card title="Documents & Contracts">
              {charter.documents.map((d) => (
                <a key={d.url} href={d.url} className="mb-3 block rounded bg-sea-700 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-sea-500">
                  {d.title}: View & Download PDF
                </a>
              ))}
              <p className="text-sm">
                Preference Form:{" "}
                {charter.preferenceFormCompleted ? (
                  <span className="rounded bg-green-600 px-2 py-0.5 text-xs font-bold text-white">Completed</span>
                ) : (
                  <a href="#" className="font-semibold text-coral-500">Fill in now</a>
                )}
              </p>
            </Card>
          )}

          {p && (
            <Card title="Financial Summary">
              <Row label="Total" value={money(p.total, p.currency)} />
              <Row label="Deposit" value={`${money(p.deposit, p.currency)} (${p.depositNote})`} />
              <Row label="Balance" value={`${money(p.balance, p.currency)} (${p.balanceNote})`} />
            </Card>
          )}
        </div>

        <Card title="Live Interactive Chat">
          <div className="flex h-[60vh] flex-col">
            <div className="flex-1 space-y-3 overflow-y-auto pr-1">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`max-w-[80%] rounded border-l-4 px-3 py-2 text-sm ${
                    m.mine ? "ml-auto border-slate-500 bg-slate-100" : m.roleLabel === "Broker" ? "border-sea-500 bg-sea-100" : "border-green-600 bg-green-50"
                  }`}
                >
                  <p className="text-xs font-bold">[{m.roleLabel}] ({m.author})</p>
                  <p>{m.body}</p>
                </div>
              ))}
            </div>
            <input className="mt-3 w-full rounded border border-slate-300 px-3 py-2 text-sm" placeholder="Type your message here..." />
          </div>
        </Card>

        <Card title="📌 Latest Notes & Pins">
          <div className="space-y-3">
            {notes.map((n) => (
              <div key={n.id} className="rounded border border-slate-200 border-l-4 border-l-sun-400 p-3 text-sm">
                <p className="font-bold">• {n.category}</p>
                <p className="whitespace-pre-line">{n.body}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
