"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    photoURL: "",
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

    const password = formData.password;

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (!/[A-Z]/.test(password)) {
      setError("Password must contain at least one uppercase letter.");
      return;
    }

    if (!/[a-z]/.test(password)) {
      setError("Password must contain at least one lowercase letter.");
      return;
    }

    if (formData.photoURL.trim()) {
      try {
        const photoUrl = new URL(formData.photoURL.trim());

        if (!["http:", "https:"].includes(photoUrl.protocol)) {
          setError("Please enter a valid HTTP or HTTPS photo URL.");
          return;
        }
      } catch {
        setError("Please enter a valid photo URL.");
        return;
      }
    }

    setLoading(true);

    try {
      const { data, error } = await authClient.signUp.email({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        photoURL: formData.photoURL.trim(),
      });

      if (error) {
        setError(error.message || "Registration failed.");
        return;
      }

      if (data) {
        setSuccess(true);

        // Automatically navigate to homepage after successful registration.
        setTimeout(() => {
          window.location.assign("/");
        }, 1800);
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
          Create Account
        </h1>

        <p className="mb-8 text-center text-gray-600 dark:text-slate-400">
          Join our Social Development Events Platform
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="name"
              className="mb-2 block font-medium text-gray-700 dark:text-slate-300"
            >
              Full Name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              autoComplete="name"
              required
              disabled={loading || success}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 disabled:bg-gray-100 dark:border-slate-700 dark:bg-[#111318] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-emerald-500 dark:disabled:bg-slate-800"
            />
          </div>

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
              htmlFor="photoURL"
              className="mb-2 block font-medium text-gray-700 dark:text-slate-300"
            >
              Profile Photo URL
              <span className="ml-1 text-sm font-normal text-gray-400 dark:text-slate-500">
                (Optional)
              </span>
            </label>

            <input
              id="photoURL"
              name="photoURL"
              type="url"
              value={formData.photoURL}
              onChange={handleChange}
              placeholder="https://example.com/photo.jpg"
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
              placeholder="Create a password"
              autoComplete="new-password"
              minLength={6}
              required
              disabled={loading || success}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 disabled:bg-gray-100 dark:border-slate-700 dark:bg-[#111318] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-emerald-500 dark:disabled:bg-slate-800"
            />

            <p className="mt-2 text-xs text-gray-500 dark:text-slate-400">
              At least 6 characters, including uppercase and lowercase letters.
            </p>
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
            {loading
              ? "Creating Account..."
              : success
                ? "Registration Successful"
                : "Register"}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-600 dark:text-slate-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-blue-600 hover:underline dark:text-emerald-400"
          >
            Login
          </Link>
        </p>
      </div>

      {success && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div
            role="status"
            aria-live="polite"
            className="w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow-2xl dark:border dark:border-slate-700 dark:bg-[#15171d]"
          >
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600 dark:bg-green-950/50 dark:text-green-400">
              ✓
            </div>

            <h2 className="mb-2 text-2xl font-bold text-gray-900 dark:text-slate-100">
              Registration Successful!
            </h2>

            <p className="text-gray-600 dark:text-slate-400">
              Your account has been created successfully. Redirecting to
              homepage...
            </p>

            <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-gray-200 dark:bg-slate-700">
              <div className="h-full w-full origin-left animate-[success-progress_1.8s_linear] rounded-full bg-green-500" />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
