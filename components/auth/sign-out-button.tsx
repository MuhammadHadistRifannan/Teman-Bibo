"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

import { authClient } from "@/lib/auth-client";

export function SignOutButton({ className = "btn btn--dark btn--sm" }: { className?: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  return (
    <button
      type="button"
      className={className}
      disabled={pending}
      onClick={async () => {
        setPending(true);
        await authClient.signOut();
        router.replace("/masuk");
        router.refresh();
      }}
    >
      <LogOut aria-hidden="true" size={18} strokeWidth={2.2} />
      {pending ? "Keluar…" : "Keluar"}
    </button>
  );
}
