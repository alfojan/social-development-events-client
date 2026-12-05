"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [year, setYear] = useState("2026");

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
  }, []);

  return (
    <footer className="mt-auto border-t border-gray-200 bg-white text-gray-600 transition-colors dark:border-gray-800 dark:bg-gray-950 dark:text-gray-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-2">
          <Link
            href="/"
            className="inline-block text-2xl font-bold tracking-tight text-gray-900 dark:text-white"
          >
            Social
            <span className="text-emerald-600 dark:text-emerald-400">
              Events
            </span>
          </Link>

          <p className="mt-4 max-w-md text-sm leading-7 text-gray-600 dark:text-gray-400">
            Bringing people together to create positive change. Discover
            community events, connect with people, and make a difference through
            meaningful social activities.
          </p>

          <p className="mt-5 text-sm font-medium text-emerald-700 dark:text-emerald-400">
            Together, we can make our community better.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 text-base font-semibold text-gray-900 dark:text-white">
            Quick Links
          </h3>

          <ul className="space-y-3 text-sm">
            <li>
              <Link
                href="/"
                className="transition hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                href="/upcoming-events"
                className="transition hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                Upcoming Events
              </Link>
            </li>

            <li>
              <Link
                href="/#features"
                className="transition hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                Our Features
              </Link>
            </li>
          </ul>
        </div>

        {/* Account Links */}
        <div>
          <h3 className="mb-5 text-base font-semibold text-gray-900 dark:text-white">
            Get Involved
          </h3>

          <ul className="space-y-3 text-sm">
            <li>
              <Link
                href="/login"
                className="transition hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                Login
              </Link>
            </li>

            <li>
              <Link
                href="/register"
                className="transition hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                Create Account
              </Link>
            </li>

            <li>
              <Link
                href="/create-event"
                className="transition hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                Create Event
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 dark:border-gray-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-center text-sm text-gray-500 sm:flex-row sm:text-left lg:px-8 dark:text-gray-500">
          <p>© {year} Social Events. All rights reserved.</p>

          <p>Built for a better community.</p>
        </div>
      </div>
    </footer>
  );
}
