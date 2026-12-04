"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function Home() {
  const { data: session, isPending, error } = authClient.useSession();

  const handleLogout = async () => {
    try {
      await authClient.signOut();
      window.location.href = "/login";
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  if (isPending) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100">
        <p className="text-lg text-gray-600">Checking your session...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
        <p className="text-red-600">
          Failed to check your session. Please try again.
        </p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4 py-10">
      <div className="w-full max-w-xl rounded-2xl bg-white p-8 text-center shadow-lg">
        <h1 className="mb-3 text-3xl font-bold text-gray-900">
          Social Development Events
        </h1>

        <p className="mb-8 text-gray-600">
          Welcome to our Social Development Events Platform.
        </p>

        {session?.user ? (
          <div>
            <div className="mb-6 rounded-xl bg-green-50 p-5">
              <h2 className="mb-2 text-xl font-semibold text-green-800">
                Welcome, {session.user.name}!
              </h2>

              <p className="text-gray-700">{session.user.email}</p>

              <p className="mt-3 text-sm font-medium text-green-700">
                You are logged in.
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/login"
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="rounded-lg border border-blue-600 px-6 py-3 font-semibold text-blue-600 transition hover:bg-blue-50"
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
