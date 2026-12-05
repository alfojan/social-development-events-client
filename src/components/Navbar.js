"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import { useTheme } from "@/components/ThemeProvider";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const pathname = usePathname();
  const router = useRouter();
  const { toggleTheme } = useTheme();

  const { data: session, isPending } = authClient.useSession();

  const isLoggedIn = Boolean(session?.user);
  const user = session?.user;

  const userName = user?.name || "User";
  const userImage = user?.image || user?.photoURL || null;
  const userInitial = userName.charAt(0).toUpperCase();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await authClient.signOut();
      setMenuOpen(false);
      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const protectedLinks = [
    { name: "Create Event", href: "/create-event", icon: "＋" },
    { name: "Manage Events", href: "/manage-events", icon: "▤" },
    { name: "Joined Events", href: "/joined-events", icon: "♧" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-slate-950/95">
      <nav className="mx-auto grid max-w-7xl grid-cols-3 items-center px-4 py-4 sm:px-6 lg:px-8">
        {/* Left: Brand */}
        <div className="flex justify-start">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-lg font-bold text-white shadow-sm">
              S
            </span>

            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-xl">
              Social<span className="text-emerald-600">Events</span>
            </span>
          </Link>
        </div>

        {/* Center: Navigation */}
        <div className="flex justify-center">
          <Link
            href={!isPending && !isLoggedIn ? "/login" : "/upcoming-events"}
            className={`whitespace-nowrap rounded-lg px-2 py-2 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
              isActive("/upcoming-events")
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                : "text-slate-600 hover:bg-slate-100 hover:text-emerald-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-emerald-300"
            }`}
          >
            Upcoming Events
          </Link>
        </div>

        {/* Right: Theme / Authentication / Profile */}
        <div className="relative flex items-center justify-end gap-1.5 sm:gap-3">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title="Toggle theme"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-amber-300 dark:hover:bg-slate-800 sm:h-10 sm:w-10"
          >
            {/* Sun Icon: Light Theme */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="block dark:hidden"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2" />
              <path d="M12 20v2" />
              <path d="m4.93 4.93 1.42 1.42" />
              <path d="m17.65 17.65 1.42 1.42" />
              <path d="M2 12h2" />
              <path d="M20 12h2" />
              <path d="m6.35 17.65-1.42 1.42" />
              <path d="m19.07 4.93-1.42 1.42" />
            </svg>

            {/* Moon Icon: Dark Theme */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="hidden dark:block"
            >
              <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6.5 6.5 0 0 0 8.268 8.268c.344-.215.825-.003.803.401" />
            </svg>
          </button>

          {isPending ? (
            <div className="h-9 w-16 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800 sm:w-24" />
          ) : isLoggedIn ? (
            <>
              {/* Profile Dropdown Trigger */}
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Open profile menu"
                aria-expanded={menuOpen}
                className="flex min-w-0 items-center gap-1 rounded-lg px-1 py-1.5 transition hover:bg-slate-100 dark:hover:bg-slate-800 sm:gap-3 sm:px-2"
              >
                {userImage ? (
                  <Image
                    src={userImage}
                    alt={userName}
                    width={36}
                    height={36}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";

                      if (e.currentTarget.nextElementSibling) {
                        e.currentTarget.nextElementSibling.style.display =
                          "flex";
                      }
                    }}
                    className="h-9 w-9 shrink-0 rounded-full border border-slate-200 object-cover dark:border-slate-700"
                  />
                ) : null}

                <div
                  style={{ display: userImage ? "none" : "flex" }}
                  className="h-9 w-9 shrink-0 items-center justify-center rounded-full border border-emerald-200 bg-emerald-100 font-semibold text-emerald-700"
                >
                  {userInitial}
                </div>

                <span className="hidden max-w-24 truncate text-sm font-semibold text-slate-700 dark:text-slate-200 sm:block">
                  {userName}
                </span>

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`hidden shrink-0 text-slate-500 transition-transform duration-200 sm:block dark:text-slate-400 ${
                    menuOpen ? "rotate-180" : ""
                  }`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {/* Separate Logout Button */}
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg border border-red-200 px-2 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950 sm:px-4 sm:text-sm"
              >
                Logout
              </button>

              {/* Profile Dropdown */}
              {menuOpen && (
                <div className="absolute right-0 top-14 z-50 w-60 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900">
                  <div className="border-b border-slate-100 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800">
                    <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                      {userName}
                    </p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {user?.email}
                    </p>
                  </div>

                  <div className="p-2">
                    {protectedLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                          isActive(link.href)
                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                            : "text-slate-700 hover:bg-slate-100 hover:text-emerald-700 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-emerald-300"
                        }`}
                      >
                        <span className="w-5 text-center text-base">
                          {link.icon}
                        </span>
                        {link.name}
                      </Link>
                    ))}
                  </div>

                  <div className="border-t border-slate-100 p-2 dark:border-slate-800">
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950"
                    >
                      <span className="w-5 text-center">↪</span>
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-lg px-2 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 sm:px-4 sm:text-sm"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="whitespace-nowrap rounded-lg bg-emerald-600 px-2.5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700 sm:px-5 sm:text-sm"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
