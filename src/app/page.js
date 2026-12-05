"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const features = [
  {
    icon: "🌱",
    title: "Environmental Care",
    description:
      "Join tree plantation, clean-up campaigns, and other activities that help protect our environment.",
  },
  {
    icon: "🤝",
    title: "Social Welfare",
    description:
      "Take part in charity programs and initiatives that support people in need.",
  },
  {
    icon: "📚",
    title: "Education & Awareness",
    description:
      "Support educational programs, share knowledge, and raise awareness to build a more informed community.",
  },
  {
    icon: "❤️",
    title: "Health & Wellbeing",
    description:
      "Participate in blood donation drives, health campaigns, and initiatives that promote healthier communities.",
  },
];

const galleryImages = [
  {
    title: "Community Volunteers",
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800",
  },
  {
    title: "Planting a Better Future",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800",
  },
  {
    title: "Together We Can",
    image: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=800",
  },
];

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchEvents = async () => {
      try {
        const response = await fetch(`${API_URL}/home-upcoming-events`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to load upcoming events.");
        }

        const data = await response.json();

        const eventList = Array.isArray(data)
          ? data
          : Array.isArray(data.events)
            ? data.events
            : [];

        setEvents(eventList);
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
    };

    fetchEvents();

    return () => controller.abort();
  }, []);

  return (
    <div className="bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#0c0d10] dark:text-slate-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-800 to-green-700 text-white">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-green-300/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:px-10 lg:py-32">
          <div>
            <span className="mb-6 inline-flex rounded-full border border-emerald-300/30 bg-white/10 px-4 py-2 text-sm font-medium text-emerald-100">
              🌍 Together for a better tomorrow
            </span>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Small Actions,
              <span className="block text-emerald-300">Big Changes.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-emerald-50/90 sm:text-lg">
              Discover community events, connect with passionate people, and
              take meaningful action to build a better and more sustainable
              society.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/upcoming-events"
                className="rounded-xl bg-white px-7 py-3.5 font-semibold text-emerald-800 shadow-lg transition hover:-translate-y-1 hover:bg-emerald-50"
              >
                Explore Events →
              </Link>

              <Link
                href="/register"
                className="rounded-xl border border-white/40 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Join Our Community
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-8">
              <div>
                <p className="text-3xl font-bold">Together</p>
                <p className="mt-1 text-sm text-emerald-100">
                  We make a difference
                </p>
              </div>

              <div>
                <p className="text-3xl font-bold">One Goal</p>
                <p className="mt-1 text-sm text-emerald-100">
                  A better society
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-emerald-300/20 blur-2xl" />

            <img
              src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=1200"
              alt="Community volunteers working together"
              className="relative h-[340px] w-full rounded-3xl object-cover shadow-2xl sm:h-[430px]"
            />

            <div className="absolute -bottom-5 left-5 rounded-2xl bg-white p-4 text-slate-900 shadow-xl sm:left-auto sm:right-5">
              <p className="text-sm font-semibold text-emerald-700">
                Make an Impact
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Your contribution matters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
            What We Do
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
            Be Part of Something Meaningful
          </h2>

          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
            Find opportunities to contribute your time, skills, and energy
            toward positive social change.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-[#15171d] dark:hover:border-slate-700"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-3xl dark:bg-emerald-950/60">
                {feature.icon}
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="bg-white py-20 transition-colors duration-200 dark:bg-[#111318]">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                Get Involved
              </span>

              <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-slate-100 sm:text-4xl">
                Upcoming Events
              </h2>

              <p className="mt-3 text-slate-600 dark:text-slate-400">
                Discover opportunities to make a difference in your community.
              </p>
            </div>

            <Link
              href="/upcoming-events"
              className="font-semibold text-emerald-700 transition hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300"
            >
              View All Events →
            </Link>
          </div>

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800"
                >
                  <div className="h-48 bg-slate-200 dark:bg-slate-800" />

                  <div className="space-y-3 bg-white p-5 dark:bg-[#15171d]">
                    <div className="h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
                    <div className="h-6 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
                    <div className="h-4 w-full rounded bg-slate-200 dark:bg-slate-800" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="rounded-2xl bg-red-50 p-8 text-center text-red-700 dark:border dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300">
              {error}
            </div>
          ) : events.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center dark:border-slate-700 dark:bg-[#15171d]">
              <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                No upcoming events yet
              </p>

              <p className="mt-2 text-slate-600 dark:text-slate-400">
                Check back soon for new community activities.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => (
                <article
                  key={event._id}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-[#15171d] dark:hover:border-slate-700"
                >
                  <div className="relative h-52 overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={event.thumbnail}
                      alt={event.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800 shadow">
                      {event.eventType}
                    </span>
                  </div>

                  <div className="flex h-full flex-col p-5">
                    <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                      📅 {formatDate(event.date)}
                    </p>

                    <h3 className="mt-3 line-clamp-1 text-xl font-bold text-slate-900 dark:text-slate-100">
                      {event.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                      {event.description}
                    </p>

                    <p className="mt-4 truncate text-sm text-slate-500 dark:text-slate-400">
                      📍 {event.location}
                    </p>

                    <Link
                      href={`/event-details/${event._id}`}
                      className="mt-5 inline-block font-semibold text-emerald-700 hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300"
                    >
                      View Event Details →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Gallery Section */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
            Our Community
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-slate-100 sm:text-4xl">
            Moments That Matter
          </h2>

          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
            Every small contribution creates memories and brings us closer to a
            better future.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((item) => (
            <div
              key={item.title}
              className="group relative h-72 overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-800"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <h3 className="absolute bottom-6 left-6 text-xl font-bold text-white">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="px-6 pb-20 md:px-10">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-emerald-900 px-6 py-16 text-center text-white sm:px-12">
          <span className="text-4xl">📩</span>

          <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
            Stay Connected With Our Community
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-emerald-100">
            Be part of the movement. Stay informed about upcoming events and new
            opportunities to make a difference.
          </p>

          <form
            onSubmit={(event) => event.preventDefault()}
            className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              placeholder="Enter your email address"
              aria-label="Email address"
              className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white px-5 py-3.5 text-slate-900 outline-none focus:ring-2 focus:ring-emerald-300"
            />

            <button
              type="submit"
              className="rounded-xl bg-emerald-300 px-7 py-3.5 font-bold text-emerald-950 transition hover:bg-emerald-200"
            >
              Subscribe
            </button>
          </form>

          <p className="mt-4 text-xs text-emerald-200">
            Newsletter interface preview. Subscription service is not connected
            yet.
          </p>
        </div>
      </section>

      {/* Call To Action */}
      <section className="border-t border-slate-200 bg-white px-6 py-16 text-center transition-colors duration-200 dark:border-slate-800 dark:bg-[#111318]">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
          Ready to Make a Difference?
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-600 dark:text-slate-400">
          Join our community and take the first step toward creating positive
          change.
        </p>

        <Link
          href="/register"
          className="mt-7 inline-block rounded-xl bg-emerald-700 px-8 py-3.5 font-semibold text-white transition hover:bg-emerald-800"
        >
          Get Started Today →
        </Link>
      </section>
    </div>
  );
}
