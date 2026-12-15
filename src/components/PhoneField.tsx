"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { ui } from "@/i18n/ui";

// [ISO code, country, dial code]. Most common guest countries first, then the rest A–Z.
const TOP: [string, string, string][] = [
  ["GB", "United Kingdom", "44"], ["US", "United States", "1"], ["DE", "Germany", "49"], ["TR", "Turkey", "90"], ["FR", "France", "33"],
  ["NL", "Netherlands", "31"], ["IT", "Italy", "39"], ["ES", "Spain", "34"], ["CH", "Switzerland", "41"], ["AT", "Austria", "43"],
  ["BE", "Belgium", "32"], ["IE", "Ireland", "353"], ["SE", "Sweden", "46"], ["NO", "Norway", "47"], ["DK", "Denmark", "45"],
  ["PL", "Poland", "48"], ["GR", "Greece", "30"], ["HR", "Croatia", "385"], ["AE", "United Arab Emirates", "971"], ["SA", "Saudi Arabia", "966"],
  ["IL", "Israel", "972"], ["CA", "Canada", "1"], ["AU", "Australia", "61"],
];
const REST: [string, string, string][] = [
  ["AL", "Albania", "355"], ["DZ", "Algeria", "213"], ["AR", "Argentina", "54"], ["AM", "Armenia", "374"], ["AZ", "Azerbaijan", "994"],
  ["BH", "Bahrain", "973"], ["BY", "Belarus", "375"], ["BA", "Bosnia and Herzegovina", "387"], ["BR", "Brazil", "55"], ["BG", "Bulgaria", "359"],
  ["CL", "Chile", "56"], ["CN", "China", "86"], ["CO", "Colombia", "57"], ["CY", "Cyprus", "357"], ["CZ", "Czechia", "420"],
  ["EG", "Egypt", "20"], ["EE", "Estonia", "372"], ["FI", "Finland", "358"], ["GE", "Georgia", "995"], ["HK", "Hong Kong", "852"],
  ["HU", "Hungary", "36"], ["IS", "Iceland", "354"], ["IN", "India", "91"], ["ID", "Indonesia", "62"], ["IR", "Iran", "98"],
  ["IQ", "Iraq", "964"], ["JP", "Japan", "81"], ["JO", "Jordan", "962"], ["KZ", "Kazakhstan", "7"], ["KW", "Kuwait", "965"],
  ["LV", "Latvia", "371"], ["LB", "Lebanon", "961"], ["LT", "Lithuania", "370"], ["LU", "Luxembourg", "352"], ["MY", "Malaysia", "60"],
  ["MT", "Malta", "356"], ["MX", "Mexico", "52"], ["MD", "Moldova", "373"], ["MC", "Monaco", "377"], ["ME", "Montenegro", "382"],
  ["MA", "Morocco", "212"], ["NZ", "New Zealand", "64"], ["MK", "North Macedonia", "389"], ["OM", "Oman", "968"], ["PK", "Pakistan", "92"],
  ["PH", "Philippines", "63"], ["PT", "Portugal", "351"], ["QA", "Qatar", "974"], ["RO", "Romania", "40"], ["RU", "Russia", "7"],
  ["RS", "Serbia", "381"], ["SG", "Singapore", "65"], ["SK", "Slovakia", "421"], ["SI", "Slovenia", "386"], ["ZA", "South Africa", "27"],
  ["KR", "South Korea", "82"], ["TW", "Taiwan", "886"], ["TH", "Thailand", "66"], ["TN", "Tunisia", "216"], ["UA", "Ukraine", "380"],
  ["UZ", "Uzbekistan", "998"], ["VN", "Vietnam", "84"],
];
const flag = (iso: string) => String.fromCodePoint(...[...iso].map((c) => 0x1f1a5 + c.charCodeAt(0)));
const ALL = [...TOP, ...REST];

/** Country code picker with flags plus the number. Posts phoneCountry (ISO) and phoneNumber; the server joins them. */
/** Country names in the page language (English list as the fallback). */
function regionNamer(lang: string) {
  if (lang === "en") return (_c: string, n: string) => n;
  try {
    const dn = new Intl.DisplayNames([lang], { type: "region" });
    return (c: string, n: string) => dn.of(c) ?? n;
  } catch {
    return (_c: string, n: string) => n;
  }
}

export function PhoneField({ id = "phone", required = false, defaultNumber = "", className = "" }: { id?: string; required?: boolean; defaultNumber?: string; className?: string }) {
  const lang = useLang();
  const t = ui(lang);
  const name = regionNamer(lang);
  const [iso, setIso] = useState(lang === "de" ? "DE" : lang === "it" ? "IT" : lang === "es" ? "ES" : "GB");
  // Guess the visitor's country from the browser language once, e.g. de-DE → Germany.
  useEffect(() => {
    const region = navigator.language.split("-")[1]?.toUpperCase();
    if (region && ALL.some(([c]) => c === region)) setIso(region);
  }, []);
  const base = className.replace(/\bw-full\b/g, "");
  const dial = ALL.find(([c]) => c === iso)?.[2] ?? "";
  return (
    <div className="flex gap-2">
      <select
        aria-label={t.countryCode}
        name="phoneCountry"
        value={iso}
        onChange={(e) => setIso(e.target.value)}
        className={`${base} w-36 shrink-0 px-2 sm:w-44`}
      >
        {TOP.map(([c, n, d]) => <option key={c} value={c}>{`${flag(c)} +${d} ${name(c, n)}`}</option>)}
        <option disabled>──────────</option>
        {REST.map(([c, n, d]) => <option key={c} value={c}>{`${flag(c)} +${d} ${name(c, n)}`}</option>)}
      </select>
      <input type="hidden" name="phoneDial" value={dial} />
      <input
        id={id}
        name="phoneNumber"
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        required={required}
        defaultValue={defaultNumber}
        placeholder={t.phonePlaceholder}
        className={`${base} w-full min-w-0 flex-1`}
      />
    </div>
  );
}
