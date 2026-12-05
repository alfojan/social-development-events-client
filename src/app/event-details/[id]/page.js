"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function EventSkeleton() {
  return (
    <div className="mx-auto max-w-6xl animate-pulse px-6 py-12">
      <div className="h-8 w-40 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-8 h-80 rounded-3xl bg-slate-200 dark:bg-slate-800 sm:h-[450px]" />
      <div className="mt-8 h-8 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-5 h-4 w-full rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-3 h-4 w-4/5 rounded bg-slate-200 dark:bg-slate-800" />
    </div>
  );
}

function EventDetailsContent() {
  const { id } = useParams();
  const router = useRouter();

  const { data: session, isPending: authPending } = authClient.useSession();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();

    async function fetchEvent() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/events/${id}`, {
          signal: controller.signal,
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to load this event.");
        }

        setEvent(data.event);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Event details error:", err);
          setError(err.message || "Unable to load this event.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchEvent();

    return () => controller.abort();
  }, [id]);

  async function handleJoinEvent() {
    if (!session?.user) {
      router.push(
        `/login?redirect=${encodeURIComponent(`/event-details/${id}`)}`,
      );
      return;
    }

    try {
      setJoining(true);
      setMessage("");
      setError("");

      const response = await fetch(`${API_URL}/join-event/${id}`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to join this event.");
      }

      setMessage("You have successfully joined this event!");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setJoining(false);
    }
  }

  if (loading || authPending) {
    return <EventSkeleton />;
  }

  if (error && !event) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-6 dark:bg-[#0c0d10]">
        <div className="max-w-lg rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm dark:border-slate-800 dark:bg-[#15171d]">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Event Not Found
          </h2>

          <p className="mt-3 leading-7 text-slate-600 dark:text-slate-400">
            {error}
          </p>

          <Link
            href="/upcoming-events"
            className="mt-7 inline-block rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800"
          >
            Back to Events
          </Link>
        </div>
      </section>
    );
  }

  if (!event) return null;

  return (
    <div className="min-h-screen bg-slate-50 transition-colors duration-300 dark:bg-[#0c0d10]">
      {/* Header */}
      <section className="bg-gradient-to-br from-emerald-950 via-emerald-800 to-green-700 px-6 py-12 text-white">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/upcoming-events"
            className="inline-flex items-center gap-2 text-sm font-medium text-emerald-100 transition hover:text-white"
          >
            ← Back to Upcoming Events
          </Link>

          <p className="mt-8 inline-flex rounded-full border border-emerald-300/30 bg-white/10 px-4 py-2 text-sm font-medium text-emerald-100">
            {event.eventType}
          </p>

          <h1 className="mt-5 max-w-4xl text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            {event.title}
          </h1>

          <p className="mt-4 text-emerald-100">
            Discover the event. Become part of the change.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto grid max-w-6xl gap-10 px-6 py-12 lg:grid-cols-3">
        {/* Event Information */}
        <div className="lg:col-span-2">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-colors duration-300 dark:border-slate-800 dark:bg-[#15171d]">
            <div className="h-72 bg-slate-100 dark:bg-slate-900 sm:h-[430px]">
              <img
                src={event.thumbnail}
                alt={event.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-9">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                About This Event
              </h2>

              <p className="mt-5 whitespace-pre-line text-base leading-8 text-slate-600 dark:text-slate-300">
                {event.description}
              </p>

              <div className="mt-9 border-t border-slate-200 pt-7 dark:border-slate-700">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  Why Participate?
                </h3>

                <p className="mt-3 leading-7 text-slate-600 dark:text-slate-400">
                  Every contribution matters. By participating in community
                  activities, you can connect with others, share your skills,
                  and help create meaningful positive change.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Event Details Sidebar */}
        <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-colors duration-300 dark:border-slate-800 dark:bg-[#15171d] sm:p-8">
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            Event Information
          </h2>

          <div className="mt-7 space-y-6">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Event Date
              </p>

              <p className="mt-2 font-semibold text-slate-900 dark:text-slate-200">
                📅 {formatDate(event.date)}
              </p>
            </div>

            <div className="border-t border-slate-100 pt-5 dark:border-slate-700">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Location
              </p>

              <p className="mt-2 font-semibold text-slate-900 dark:text-slate-200">
                📍 {event.location}
              </p>
            </div>

            <div className="border-t border-slate-100 pt-5 dark:border-slate-700">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Category
              </p>

              <p className="mt-2 font-semibold text-emerald-700 dark:text-emerald-400">
                {event.eventType}
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-200 pt-7 dark:border-slate-700">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Interested in Joining?
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
              Take part in this activity and help make a positive difference in
              your community.
            </p>

            {session?.user ? (
              <button
                onClick={handleJoinEvent}
                disabled={joining || Boolean(message)}
                className="mt-6 w-full rounded-xl bg-emerald-700 px-5 py-3.5 font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {message
                  ? "Successfully Joined"
                  : joining
                    ? "Joining..."
                    : "Join This Event"}
              </button>
            ) : (
              <Link
                href={`/login?redirect=${encodeURIComponent(`/event-details/${id}`)}`}
                className="mt-6 block rounded-xl bg-emerald-700 px-5 py-3.5 text-center font-semibold text-white transition hover:bg-emerald-800"
              >
                Login to Join
              </Link>
            )}

            {message && (
              <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm leading-6 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300">
                {message}
              </p>
            )}

            {error && (
              <p className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm leading-6 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
                {error}
              </p>
            )}
          </div>
        </aside>
      </main>
    </div>
  );
}

export default function EventDetailsPage() {
  return (
    <Suspense fallback={<EventSkeleton />}>
      <EventDetailsContent />
    </Suspense>
  );
}
