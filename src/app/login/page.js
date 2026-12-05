"use client";

import { useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });

    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess(false);
    setLoading(true);

    try {
      const { data, error } = await authClient.signIn.email({
        email: formData.email.trim(),
        password: formData.password,
      });

      if (error) {
        setError(
          error.message || "Login failed. Please check your credentials.",
        );
        return;
      }

      if (data) {
        setSuccess(true);

        const params = new URLSearchParams(window.location.search);
        const redirectTo = params.get("redirect");

        // Allow only safe internal paths.
        const safeRedirect =
          redirectTo &&
          redirectTo.startsWith("/") &&
          !redirectTo.startsWith("//") &&
          !redirectTo.startsWith("/\\");

        setTimeout(() => {
          window.location.assign(safeRedirect ? redirectTo : "/");
        }, 1500);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4 py-10 transition-colors duration-200 dark:bg-[#0c0d10]">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg transition-colors duration-200 dark:border dark:border-slate-800 dark:bg-[#15171d]">
        <h1 className="mb-2 text-center text-3xl font-bold text-gray-900 dark:text-slate-100">
          Welcome Back
        </h1>

        <p className="mb-8 text-center text-gray-600 dark:text-slate-400">
          Login to your Social Development Events account
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block font-medium text-gray-700 dark:text-slate-300"
            >
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              autoComplete="email"
              required
              disabled={loading || success}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 disabled:bg-gray-100 dark:border-slate-700 dark:bg-[#111318] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-emerald-500 dark:disabled:bg-slate-800"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block font-medium text-gray-700 dark:text-slate-300"
            >
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              disabled={loading || success}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 disabled:bg-gray-100 dark:border-slate-700 dark:bg-[#111318] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-emerald-500 dark:disabled:bg-slate-800"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:border dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || success}
            className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Logging In..." : success ? "Login Successful" : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-600 dark:text-slate-400">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-blue-600 hover:underline dark:text-emerald-400"
          >
            Register
          </Link>
        </p>
      </div>

      {success && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 top-20 z-[100] flex w-[calc(100%-2rem)] max-w-sm items-center gap-3 rounded-xl border border-green-200 bg-white p-4 shadow-xl dark:border-green-900/60 dark:bg-[#15171d]"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-xl font-bold text-green-600 dark:bg-green-950/50 dark:text-green-400">
            ✓
          </div>

          <div>
            <p className="font-semibold text-gray-900 dark:text-slate-100">
              Login Successful!
            </p>
            <p className="mt-1 text-sm text-gray-600 dark:text-slate-400">
              Welcome back! Redirecting...
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
