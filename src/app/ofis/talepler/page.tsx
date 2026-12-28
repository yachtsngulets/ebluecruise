import { Suspense } from "react";
import { getYacht } from "@/lib/content";
import { logReady, readEnquiries, type Enquiry, type EnquiryKind } from "@/lib/enquiry-log";
import { isOffice } from "@/lib/ofis-auth";
import { site } from "@/lib/site";
import { sendLink, toggleTest } from "./actions";

const KIND: Record<EnquiryKind, string> = { quote: "Teklif formu", birthday: "Doğum günü formu", cabin: "Kabin formu", whatsapp: "WhatsApp tıklaması" };
const PERIODS = [[30, "Son 30 gün"], [90, "Son 90 gün"], [365, "Son 1 yıl"], [0, "Tümü"]] as const;
const TZ = "Europe/Istanbul";
const DAY = 86_400_000;

const regions = new Intl.DisplayNames(["tr"], { type: "region" });
const day = (iso: string) => new Date(iso).toLocaleDateString("sv-SE", { timeZone: TZ });
const when = (iso: string) => new Date(iso).toLocaleString("tr-TR", { timeZone: TZ, day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
const boatName = (slug: string) => getYacht(slug)?.name ?? slug;
const isQuotePage = (p?: string) => Boolean(p && /\/(get-a-quote|angebot-anfordern|richiedi-preventivo|solicitar-presupuesto)$/.test(p));

/** The page that brought the enquiry: the quote form is opened from another page, so that page counts. */
const sourcePage = (e: Enquiry) => (isQuotePage(e.page) ? e.from || e.page : e.page) ?? "Bilinmiyor";
const pageLabel = (p: string) => (p === "/" ? "Ana sayfa" : isQuotePage(p) ? `${p} (forma doğrudan gelmiş)` : p);

function count(rows: Enquiry[], key: (e: Enquiry) => string | undefined): [string, number][] {
  const m = new Map<string, number>();
  for (const r of rows) {
    const k = key(r);
    if (k) m.set(k, (m.get(k) ?? 0) + 1);
  }
  return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "tr"));
}

const card = "rounded-2xl border border-sea-100 bg-white p-5";

function Tile({ label, value, note }: { label: string; value: string | number; note?: string }) {
  return (
    <div className={card}>
      <p className="text-sm text-slate-600">{label}</p>
      <p className="mt-1 text-3xl font-bold text-sea-900">{value}</p>
      {note && <p className="mt-1 text-xs text-slate-500">{note}</p>}
    </div>
  );
}

function Ranking({ title, rows, empty }: { title: string; rows: [string, number][]; empty: string }) {
  const top = rows[0]?.[1] ?? 1;
  return (
    <section className={card}>
      <h2 className="font-bold text-sea-900">{title}</h2>
      {rows.length === 0 && <p className="mt-3 text-sm text-slate-500">{empty}</p>}
      <ol className="mt-3 space-y-2.5">
        {rows.slice(0, 12).map(([k, n]) => (
          <li key={k}>
            <div className="flex justify-between gap-3 text-sm">
              <span className="min-w-0 break-words">{k}</span>
              <span className="font-semibold tabular-nums">{n}</span>
            </div>
            <div className="mt-1 h-1.5 rounded-r bg-sea-500" style={{ width: `${(n / top) * 100}%` }} />
          </li>
        ))}
      </ol>
      {rows.length > 12 && <p className="mt-3 text-xs text-slate-500">ve {rows.length - 12} satır daha</p>}
    </section>
  );
}

/** Enquiries per day (up to 90 days) or per month. */
function Timeline({ rows, days, now }: { rows: Enquiry[]; days: number; now: number }) {
  const daily = days > 0 && days <= 90;
  const keyOf = (iso: string) => (daily ? day(iso) : day(iso).slice(0, 7));
  const n = new Map(count(rows, (e) => keyOf(e.at)));
  const keys: string[] = [];
  const first = days ? now - (days - 1) * DAY : new Date(rows.at(-1)?.at ?? now).getTime();
  for (let t = first; t <= now + DAY; t += DAY) {
    const k = keyOf(new Date(Math.min(t, now)).toISOString());
    if (keys.at(-1) !== k) keys.push(k);
  }
  const max = Math.max(1, ...n.values());
  const label = (k: string) => new Date(`${daily ? k : `${k}-01`}T12:00:00Z`).toLocaleDateString("tr-TR", daily ? { day: "numeric", month: "short" } : { month: "short", year: "numeric" });
  return (
    <section className={card}>
      <h2 className="font-bold text-sea-900">{daily ? "Günlere göre form talepleri" : "Aylara göre form talepleri"}</h2>
      <div className="mt-4 flex h-32 items-end gap-0.5 border-b border-slate-300">
        {keys.map((k) => (
          <div key={k} title={`${label(k)}: ${n.get(k) ?? 0} talep`} className="flex h-full flex-1 items-end justify-center">
            <div className="w-full max-w-6 rounded-t bg-sea-500" style={{ height: `${((n.get(k) ?? 0) / max) * 100}%` }} />
          </div>
        ))}
      </div>
      <div className="mt-1 flex justify-between text-xs text-slate-500">
        <span>{label(keys[0])}</span>
        <span>En yoğun: {max === 1 && !n.size ? 0 : max} talep</span>
        <span>{keys.length > 1 ? label(keys.at(-1)!) : ""}</span>
      </div>
    </section>
  );
}

function SignIn({ state }: { state?: string }) {
  return (
    <div className="mx-auto mt-20 max-w-md rounded-2xl border border-sea-100 bg-white p-8 text-center">
      <h1 className="text-2xl font-bold text-sea-900">Talep istatistikleri</h1>
      <p className="mt-3 text-slate-600">Bu sayfa yalnızca ofis içindir. Giriş bağlantısı {site.email} adresine gönderilir.</p>
      {state === "gonderildi" && <p className="mt-4 rounded-lg bg-sea-100 p-3 text-sm font-semibold text-sea-900">Bağlantı gönderildi. E-postanızı açın, 30 dakika geçerli.</p>}
      {state === "eski" && <p className="mt-4 rounded-lg bg-sea-100 p-3 text-sm font-semibold text-sea-900">Bu bağlantının süresi dolmuş. Yeni bir bağlantı isteyin.</p>}
      {state === "hata" && <p className="mt-4 rounded-lg bg-sea-100 p-3 text-sm font-semibold text-sea-900">E-posta gönderilemedi. Birazdan tekrar deneyin.</p>}
      <form action={sendLink}>
        <button className="mt-6 rounded-full bg-sun-400 px-6 py-3 font-bold text-sea-950 hover:bg-sun-500">Giriş bağlantısı gönder</button>
      </form>
    </div>
  );
}

async function Stats({ searchParams }: { searchParams: PageProps<"/ofis/talepler">["searchParams"] }) {
  const { gun, giris } = await searchParams;
  if (!(await isOffice())) return <SignIn state={typeof giris === "string" ? giris : undefined} />;
  if (!logReady) return <p className="p-8">Kayıt deposu henüz bağlı değil.</p>;

  const days = PERIODS.some(([d]) => String(d) === gun) ? Number(gun) : 30;
  const all = await readEnquiries();
  const now = new Date().getTime();
  const start = days ? day(new Date(now - (days - 1) * DAY).toISOString()) : "";
  const listed = all.filter((e) => day(e.at) >= start);
  const real = listed.filter((e) => !e.test);
  const forms = real.filter((e) => e.kind !== "whatsapp");
  const wa = real.filter((e) => e.kind === "whatsapp");
  const today = day(new Date(now).toISOString());
  const boats = count(forms, (e) => e.boat && boatName(e.boat));

  return (
    <div className="mx-auto max-w-6xl space-y-5 px-4 py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-2xl font-bold text-sea-900">Talep istatistikleri</h1>
        <nav className="flex flex-wrap gap-2 text-sm">
          {PERIODS.map(([d, l]) => (
            <a key={d} href={`/ofis/talepler?gun=${d}`} aria-current={d === days ? "page" : undefined} className={`rounded-full border px-4 py-1.5 font-semibold ${d === days ? "border-sea-900 bg-sea-900 text-white" : "border-sea-100 bg-white text-sea-900"}`}>
              {l}
            </a>
          ))}
        </nav>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Tile label="Form talebi" value={forms.length} note={PERIODS.find(([d]) => d === days)![1]} />
        <Tile label="Bugün" value={forms.filter((e) => day(e.at) === today).length} note="Form talebi" />
        <Tile label="En çok istenen tekne" value={boats[0]?.[0] ?? "Yok"} note={boats[0] && `${boats[0][1]} talep`} />
        <Tile label="WhatsApp tıklaması" value={wa.length} note="Mesajın gönderildiğini göstermez" />
      </div>

      <Timeline rows={forms} days={days} now={now} />

      <div className="grid gap-5 md:grid-cols-2">
        <Ranking title="Tekneler" rows={boats} empty="Tekne adı geçen talep yok." />
        <Ranking title="Talebin geldiği sayfa" rows={count(forms, (e) => pageLabel(sourcePage(e)))} empty="Henüz talep yok." />
        <Ranking title="Ülkeler (telefon koduna göre)" rows={count(forms, (e) => e.country && regions.of(e.country))} empty="Henüz talep yok." />
        <Ranking title="Siteye nereden gelmişler" rows={count(forms, (e) => e.ref ?? "Doğrudan / bilinmiyor")} empty="Henüz talep yok." />
        <Ranking title="Seyahat ayı" rows={count(forms, (e) => e.dateFrom && new Date(`${e.dateFrom}T12:00:00Z`).toLocaleDateString("tr-TR", { month: "long", year: "numeric" }))} empty="Tarih yazılmış talep yok." />
        <Ranking title="WhatsApp'a tıklanan sayfalar" rows={count(wa, (e) => pageLabel(e.page ?? "Bilinmiyor"))} empty="Henüz tıklama yok." />
      </div>

      <section className={card}>
        <h2 className="font-bold text-sea-900">Son kayıtlar</h2>
        <p className="mt-1 text-sm text-slate-600">İsim ve iletişim bilgileri burada tutulmaz, {site.email} adresine gelen e-postadadır. Deneme kayıtlarını işaretlerseniz sayılara katılmaz.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="border-b border-slate-300 text-slate-600">
              <tr>{["Tarih", "Tür", "Tekne / konu", "Geldiği sayfa", "Ülke", "Kişi", "Seyahat", ""].map((h) => <th key={h} className="py-2 pr-4 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {listed.slice(0, 200).map((e) => (
                <tr key={e.id} className={`border-b border-sea-100 align-top ${e.test ? "text-slate-400" : ""}`}>
                  <td className="whitespace-nowrap py-2 pr-4">{when(e.at)}</td>
                  <td className="py-2 pr-4">{KIND[e.kind]}</td>
                  <td className="py-2 pr-4">{(e.boat && boatName(e.boat)) || e.interest || e.destination || "Belirtilmemiş"}</td>
                  <td className="break-words py-2 pr-4">{pageLabel(sourcePage(e))}</td>
                  <td className="py-2 pr-4">{e.country ? regions.of(e.country) : ""}</td>
                  <td className="py-2 pr-4">{e.guests ?? ""}</td>
                  <td className="whitespace-nowrap py-2 pr-4">{e.dateFrom ?? ""}</td>
                  <td className="py-2">
                    <form action={toggleTest}>
                      <input type="hidden" name="id" value={e.id} />
                      <input type="hidden" name="gun" value={days} />
                      <input type="hidden" name="test" value={e.test ? "0" : "1"} />
                      <button className="whitespace-nowrap text-sea-700 underline">{e.test ? "Deneme değil" : "Deneme"}</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {listed.length === 0 && <p className="py-6 text-slate-500">Bu dönemde kayıt yok.</p>}
          {listed.length > 200 && <p className="py-3 text-xs text-slate-500">En yeni 200 kayıt gösteriliyor.</p>}
        </div>
      </section>
    </div>
  );
}

export default function TaleplerPage({ searchParams }: PageProps<"/ofis/talepler">) {
  return (
    <main className="min-h-screen">
      <Suspense fallback={<p className="p-8 text-slate-600">Yükleniyor…</p>}>
        <Stats searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
