"use client";

import { useState } from "react";

export function CopySnippet({ code }: { code: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="rounded-xl border border-sea-100 bg-white">
      <pre className="overflow-x-auto whitespace-pre-wrap break-all p-4 text-sm text-slate-800"><code>{code}</code></pre>
      <div className="border-t border-sea-100 p-3 text-right">
        <button
          type="button"
          onClick={() => navigator.clipboard.writeText(code).then(() => { setDone(true); setTimeout(() => setDone(false), 2000); })}
          className="rounded-full bg-sea-900 px-5 py-2 text-sm font-bold text-white hover:bg-sea-700"
        >
          {done ? "Copied" : "Copy code"}
        </button>
      </div>
    </div>
  );
}
