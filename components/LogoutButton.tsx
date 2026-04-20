"use client";

import { useRouter } from "next/navigation";

const LogoutButton = () => {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  return (
    <button
      onClick={handleLogout}
      className="text-zinc-500 hover:text-red-400 text-sm transition-colors cursor-pointer"
    >
      Logout
    </button>
  );
};

export default LogoutButton;
