"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function EventSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#15171d]">
      <div className="h-52 bg-slate-200 dark:bg-slate-800" />
      <div className="space-y-4 p-5">
        <div className="h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-6 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-4 w-full rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-10 w-full rounded-lg bg-slate-200 dark:bg-slate-800" />
      </div>
    </div>
  );
}

export default function UpcomingEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search and Category Filter
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchEvents() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/upcoming-events`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to load upcoming events.");
        }

        const data = await response.json();

        if (!data.success || !Array.isArray(data.events)) {
          throw new Error("Unexpected response from the server.");
        }

        setEvents(data.events);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Upcoming events error:", err);
          setError("Unable to load events right now. Please try again later.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchEvents();

    return () => controller.abort();
  }, []);

  // Get Unique Categories From Events
  const categories = [
    "All Categories",
    ...new Set(
      events
        .map((event) => event.eventType)
        .filter(Boolean)
        .sort((a, b) => a.localeCompare(b)),
    ),
  ];

  // Search and Filter Events
  const filteredEvents = events.filter((event) => {
    const matchesCategory =
      selectedCategory === "All Categories" ||
      event.eventType === selectedCategory;

    const searchValue = searchTerm.trim().toLowerCase();

    const matchesSearch =
      !searchValue ||
      [event.title, event.description, event.location, event.eventType].some(
        (value) => value?.toLowerCase().includes(searchValue),
      );

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0c0d10]">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-emerald-950 via-emerald-800 to-green-700 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex rounded-full border border-emerald-300/30 bg-white/10 px-4 py-2 text-sm font-medium text-emerald-100">
            Discover & Participate
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Upcoming Events
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-emerald-50/90 sm:text-lg">
            Explore community activities, connect with passionate people, and
            become part of meaningful social change.
          </p>
        </div>
      </section>

      {/* Events Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        {/* Section Heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              Make a Difference
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Explore Community Events
            </h2>

            <p className="mt-3 text-slate-600 dark:text-slate-400">
              Find an opportunity and take your first step toward positive
              change.
            </p>
          </div>

          {/* Create Event Button */}
          <Link
            href="/create-event"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-emerald-800"
          >
            <span className="text-xl">+</span>
            Create Event
          </Link>
        </div>

        {/* Search and Category Filters */}
        {!loading && !error && events.length > 0 && (
          <div className="mb-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#15171d] sm:p-6">
            {/* Search Bar */}
            <div className="relative">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search events by title, location or category..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100 dark:border-slate-700 dark:bg-[#111318] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-[#15171d] dark:focus:ring-emerald-900/40"
              />

              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  ×
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div className="mt-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  Browse by Category
                </h3>

                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {categories.length - 1} Categories
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      selectedCategory === category
                        ? "bg-emerald-700 text-white shadow-sm"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:bg-[#111318] dark:text-slate-300 dark:hover:border-emerald-800 dark:hover:bg-emerald-950/40 dark:hover:text-emerald-300"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Event Count */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {loading
              ? "Loading events..."
              : error
                ? "Events unavailable"
                : `${filteredEvents.length} ${
                    filteredEvents.length === 1 ? "Event" : "Events"
                  } Found`}
          </p>

          {!loading &&
            !error &&
            (searchTerm || selectedCategory !== "All Categories") && (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All Categories");
                }}
                className="text-sm font-semibold text-emerald-700 transition hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
              >
                Clear All Filters
              </button>
            )}
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <EventSkeleton key={index} />
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-14 text-center dark:border-red-900/60 dark:bg-red-950/30">
            <h3 className="text-xl font-bold text-red-700 dark:text-red-300">
              Something went wrong
            </h3>

            <p className="mt-3 text-red-600 dark:text-red-400">{error}</p>

            <button
              onClick={() => window.location.reload()}
              className="mt-6 rounded-xl bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* No Events State */}
        {!loading && !error && events.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center dark:border-slate-700 dark:bg-[#15171d]">
            <div className="text-5xl">🌱</div>

            <h3 className="mt-5 text-2xl font-bold text-slate-900 dark:text-slate-100">
              No Upcoming Events Yet
            </h3>

            <p className="mx-auto mt-3 max-w-md leading-7 text-slate-600 dark:text-slate-400">
              There are no upcoming community events at the moment. Please check
              back later or create an event to inspire others.
            </p>

            <Link
              href="/create-event"
              className="mt-7 inline-block rounded-xl bg-emerald-700 px-7 py-3 font-semibold text-white transition hover:bg-emerald-800"
            >
              Create an Event
            </Link>
          </div>
        )}

        {/* Filtered Events Grid */}
        {!loading &&
          !error &&
          events.length > 0 &&
          filteredEvents.length > 0 && (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredEvents.map((event) => (
                <article
                  key={event._id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-[#15171d] dark:hover:border-slate-700"
                >
                  {/* Event Image */}
                  <div className="relative h-52 overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <Image
                      src={event.thumbnail}
                      alt={event.title || "Community event"}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />

                    <span className="absolute left-4 top-4 z-10 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800 shadow">
                      {event.eventType}
                    </span>
                  </div>

                  {/* Event Information */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                      <span>📅</span>
                      <span>{formatDate(event.date)}</span>
                    </div>

                    <h3 className="mt-4 line-clamp-1 text-xl font-bold text-slate-900 dark:text-slate-100">
                      {event.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 flex-1 text-sm leading-7 text-slate-600 dark:text-slate-400">
                      {event.description}
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                      <span>📍</span>
                      <span className="line-clamp-1">{event.location}</span>
                    </div>

                    <Link
                      href={`/event-details/${event._id}`}
                      className="mt-6 block rounded-xl bg-emerald-700 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-emerald-800"
                    >
                      View Event Details →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

        {/* No Matching Events */}
        {!loading &&
          !error &&
          events.length > 0 &&
          filteredEvents.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-[#15171d]">
              <div className="text-5xl">🔍</div>

              <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-slate-100">
                No Matching Events Found
              </h3>

              <p className="mt-3 text-slate-600 dark:text-slate-400">
                Try another search term or choose a different category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All Categories");
                }}
                className="mt-6 rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800"
              >
                Clear Filters
              </button>
            </div>
          )}
      </section>
    </div>
  );
}
