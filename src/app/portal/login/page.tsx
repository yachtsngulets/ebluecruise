import type { Metadata } from "next";

export const metadata: Metadata = { title: "Charter Portal Login", robots: { index: false, follow: false } };

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-sea-900 p-4">
      <form className="w-full max-w-sm rounded-xl bg-white p-8 shadow-xl">
        <p className="font-display text-2xl font-bold text-sea-900">Charter Portal</p>
        <p className="mt-1 text-sm text-slate-600">Sign in with the details from your invitation email.</p>
        <label className="mt-6 block text-sm font-semibold">
          Email
          <input type="email" name="email" required className="mt-1 w-full rounded border border-slate-300 px-3 py-2" />
        </label>
        <label className="mt-4 block text-sm font-semibold">
          Password
          <input type="password" name="password" required className="mt-1 w-full rounded border border-slate-300 px-3 py-2" />
        </label>
        <button className="mt-6 w-full rounded-full bg-sun-400 py-2 font-bold uppercase text-sea-950">Sign In</button>
      </form>
    </div>
  );
}
