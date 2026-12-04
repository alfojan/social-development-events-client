"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function ProtectedLayout({ children }) {
  const router = useRouter();

  const { data: session, isPending, error } = authClient.useSession();

  useEffect(() => {
    if (!isPending && (!session || error)) {
      router.replace("/login");
    }
  }, [session, isPending, error, router]);

  if (isPending || !session || error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100">
        <p className="text-lg text-gray-600">
          {!isPending
            ? "Redirecting to login..."
            : "Checking authentication..."}
        </p>
      </main>
    );
  }

  return <>{children}</>;
}
