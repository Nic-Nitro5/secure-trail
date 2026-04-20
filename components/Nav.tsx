import Link from "next/link";
import { getSession } from "@/lib/session";
import LogoutButton from "./LogoutButton";

const Nav = async () => {
  const session = await getSession();

  return (
    // TODO: Add mobile menu with hamburger icon and slide-out panel for nav links on small screens
    <nav className="border-b border-zinc-800 bg-black/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link
          href="/dashboard"
          className="text-amber-400 font-bold tracking-widest text-sm uppercase"
        >
          Secure Trail
        </Link>

        {session ? (
          <div className="flex items-center gap-6">
            <Link
              href="/dashboard"
              className="text-zinc-400 hover:text-zinc-100 text-sm transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/send-ping"
              className="text-zinc-400 hover:text-zinc-100 text-sm transition-colors"
            >
              Send Ping
            </Link>
            <Link
              href="/pings"
              className="text-zinc-400 hover:text-zinc-100 text-sm transition-colors"
            >
              All Pings
            </Link>
            <span className="text-zinc-600 text-sm hidden sm:block">|</span>
            <span className="text-zinc-500 text-xs hidden sm:block">
              {session.username}
            </span>
            <LogoutButton />
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-zinc-400 hover:text-zinc-100 text-sm transition-colors"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="bg-amber-500 hover:bg-amber-400 text-black text-sm font-semibold px-3 py-1.5 rounded transition-colors"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Nav;
