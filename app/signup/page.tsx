"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const SignupPage = () => {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // TODO: Investigate the deprecated form event handling in React 18 and see if there's a better way to do this
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const fd = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: fd.get("username"),
          email: fd.get("email"),
          password: fd.get("password"),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error);
        return;
      }
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      setError("Network error, please try again");
      console.error("Signup error:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <p className="text-amber-400 font-bold tracking-widest text-xs uppercase mb-2">
            Secure Trail
          </p>
          <h1 className="text-2xl font-bold text-zinc-100">Register Agent</h1>
          <p className="text-zinc-500 text-sm mt-1">
            Create your classified account
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-4"
        >
          <div>
            <label
              className="block text-xs text-zinc-400 mb-1.5"
              htmlFor="username"
            >
              Agent Name
            </label>
            <input
              id="username"
              name="username"
              type="text"
              required
              minLength={2}
              placeholder="Bond"
              className="w-full bg-zinc-800 border border-zinc-700 text-zinc-100 placeholder-zinc-600 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-amber-500 transition-colors"
            />
          </div>
          <div>
            <label
              className="block text-xs text-zinc-400 mb-1.5"
              htmlFor="email"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="007@mi6.gov.uk"
              className="w-full bg-zinc-800 border border-zinc-700 text-zinc-100 placeholder-zinc-600 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-amber-500 transition-colors"
            />
          </div>
          <div>
            <label
              className="block text-xs text-zinc-400 mb-1.5"
              htmlFor="password"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              minLength={8}
              placeholder="Min. 8 characters"
              className="w-full bg-zinc-800 border border-zinc-700 text-zinc-100 placeholder-zinc-600 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-amber-500 transition-colors"
            />
          </div>

          {error && (
            <p className="text-red-400 text-xs bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-500 hover:bg-amber-400 disabled:bg-amber-500/40 text-black font-semibold py-2.5 rounded-lg text-sm transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            {loading ? "Creating account…" : "Create Account"}
          </button>
        </form>

        <p className="text-center text-zinc-600 text-sm mt-4">
          Already registered?{" "}
          <Link
            href="/login"
            className="text-amber-400 hover:text-amber-300 transition-colors"
          >
            Login
          </Link>
        </p>
      </div>
    </main>
  );
};

export default SignupPage;
