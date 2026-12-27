"use server";

import { redirect } from "next/navigation";
import { markTest } from "@/lib/enquiry-log";
import { notifyOffice } from "@/lib/notify";
import { isOffice, makeLinkToken } from "@/lib/ofis-auth";
import { site } from "@/lib/site";

let lastSent = 0;

/** Emails the sign-in link, always to the office address, at most once a minute. */
export async function sendLink() {
  let sent = Date.now() - lastSent < 60_000;
  if (!sent) {
    const token = makeLinkToken();
    if (token) {
      const url = `${site.url}/ofis/giris?t=${token}`;
      sent = await notifyOffice({
        to: site.email,
        subject: "Talep istatistikleri giriş bağlantısı",
        heading: "Talep istatistikleri",
        text: `İstatistik sayfasını açmak için: ${url}\n\nBağlantı 30 dakika geçerlidir. Siz istemediyseniz bu e-postayı silebilirsiniz.`,
        sections: [{ title: "Giriş", rows: [["Sayfayı açın", url, "link"], ["Not", "Bağlantı 30 dakika geçerlidir. Siz istemediyseniz bu e-postayı silebilirsiniz."]] }],
      });
      if (sent) lastSent = Date.now();
    }
  }
  redirect(`/ofis/talepler?giris=${sent ? "gonderildi" : "hata"}`);
}

export async function toggleTest(form: FormData) {
  if (!(await isOffice())) return;
  await markTest(String(form.get("id") ?? ""), form.get("test") === "1");
  const gun = String(form.get("gun") ?? "").replace(/\D/g, "").slice(0, 4);
  redirect(`/ofis/talepler${gun ? `?gun=${gun}` : ""}`);
}
