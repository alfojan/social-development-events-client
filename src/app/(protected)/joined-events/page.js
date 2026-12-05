"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

function formatDate(dateValue) {
  if (!dateValue) return "Date not available";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return String(dateValue).slice(0, 10);
  }

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function getEventId(event) {
  return event?._id || event?.id || event?.eventId;
}

export default function JoinedEventsPage() {
  const { data: session, isPending } = authClient.useSession();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const userEmail = session?.user?.email;

  const fetchJoinedEvents = useCallback(async () => {
    if (!userEmail) return;

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/joined-events/${encodeURIComponent(userEmail)}`,
        {
          credentials: "include",
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not load your joined events.");
      }

      const joinedRecords = Array.isArray(result.joinedEvents)
        ? result.joinedEvents
        : Array.isArray(result.events)
          ? result.events
          : [];

      const joinedEvents = joinedRecords
        .map((record) => record.event || record)
        .filter((event) => event && getEventId(event))
        .sort((a, b) => {
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        });

      setEvents(joinedEvents);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, [userEmail]);

  useEffect(() => {
    if (!isPending && userEmail) {
      fetchJoinedEvents();
    }
  }, [isPending, userEmail, fetchJoinedEvents]);

  if (isPending || loading) {
    return (
      <section className="min-h-screen bg-gray-50 px-4 py-12 dark:bg-[#0c0d10]">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 h-9 w-64 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800" />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-[#15171d]"
              >
                <div className="h-48 bg-gray-200 dark:bg-gray-800" />

                <div className="space-y-3 p-5">
                  <div className="h-5 w-3/4 rounded bg-gray-200 dark:bg-gray-800" />
                  <div className="h-4 w-1/2 rounded bg-gray-200 dark:bg-gray-800" />
                  <div className="h-10 rounded bg-gray-200 dark:bg-gray-800" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-12 dark:bg-[#0c0d10]">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
            YOUR ACTIVITIES
          </p>

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            Joined Events
          </h1>

          <p className="mt-3 text-gray-600 dark:text-gray-400">
            Keep track of the community events you have joined.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-6 flex flex-col justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300 sm:flex-row sm:items-center"
          >
            <p>{error}</p>

            <button
              type="button"
              onClick={fetchJoinedEvents}
              className="font-semibold underline"
            >
              Try Again
            </button>
          </div>
        )}

        {!error && events.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center dark:border-gray-700 dark:bg-[#15171d]">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl dark:bg-emerald-950/40">
              <span aria-hidden="true">🌱</span>
            </div>

            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              You haven't joined any events yet.
            </h2>

            <p className="mx-auto mt-2 max-w-md text-gray-600 dark:text-gray-400">
              Explore upcoming community events and join activities that make a
              positive difference.
            </p>

            <Link
              href="/upcoming-events"
              className="mt-6 inline-flex rounded-lg bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700"
            >
              Explore Events
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                You have joined{" "}
                <span className="font-bold text-gray-900 dark:text-white">
                  {events.length}
                </span>{" "}
                {events.length === 1 ? "event" : "events"}.
              </p>

              <Link
                href="/upcoming-events"
                className="text-sm font-semibold text-emerald-600 transition hover:text-emerald-700 dark:text-emerald-400"
              >
                Explore More →
              </Link>
            </div>

            <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => {
                const eventId = getEventId(event);

                return (
                  <article
                    key={eventId}
                    className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-800 dark:bg-[#15171d]"
                  >
                    <Image
                      src={event.thumbnail || "/default-thumbnail.jpg"}
                      alt={event.title || "Event thumbnail"}
                      width={600}
                      height={320}
                      sizes="(max-width: 768px) 100vw, 600px"
                      className="h-48 w-full shrink-0 object-cover"
                    />

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex min-h-7 items-center justify-between gap-3">
                        <span className="max-w-[70%] truncate rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                          {event.eventType || "Community Event"}
                        </span>

                        <span className="shrink-0 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                          ✓ Joined
                        </span>
                      </div>

                      <h2 className="mt-3 line-clamp-1 min-h-7 text-xl font-bold text-gray-900 dark:text-white">
                        {event.title || "Untitled Event"}
                      </h2>

                      <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-gray-600 dark:text-gray-400">
                        {event.description || "No description available."}
                      </p>

                      <div className="mt-4 min-h-[52px] space-y-2 text-sm text-gray-600 dark:text-gray-400">
                        <p className="truncate">
                          📍 {event.location || "Location not available"}
                        </p>

                        <p className="truncate">📅 {formatDate(event.date)}</p>
                      </div>

                      <Link
                        href={`/event-details/${eventId}`}
                        className="mt-auto block rounded-lg border border-emerald-600 px-4 py-3 text-center text-sm font-semibold text-emerald-700 transition hover:bg-emerald-600 hover:text-white dark:text-emerald-400 dark:hover:text-white"
                      >
                        View Event Details
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
