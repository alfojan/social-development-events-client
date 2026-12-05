"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

function getTomorrowDate() {
  const date = new Date();
  date.setDate(date.getDate() + 1);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function CreateEventPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    eventType: "",
    thumbnail: "",
    location: "",
    date: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const { title, description, eventType, thumbnail, location, date } =
      formData;

    if (
      !title.trim() ||
      !description.trim() ||
      !eventType ||
      !thumbnail.trim() ||
      !location.trim() ||
      !date
    ) {
      setError("Please complete all fields.");
      return;
    }

    if (date < getTomorrowDate()) {
      setError("Please select a future event date.");
      return;
    }

    try {
      new URL(thumbnail);

      if (!["http:", "https:"].includes(new URL(thumbnail).protocol)) {
        setError("Please enter a valid image URL.");
        return;
      }
    } catch {
      setError("Please enter a valid image URL.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          eventType,
          thumbnail: thumbnail.trim(),
          location: location.trim(),
          date,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to create the event. Please try again.",
        );
      }

      router.push("/upcoming-events");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-12 dark:bg-[#0c0d10]">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <Link
            href="/upcoming-events"
            className="text-sm font-medium text-emerald-600 transition hover:text-emerald-700 dark:text-emerald-400"
          >
            ← Back to Upcoming Events
          </Link>

          <h1 className="mt-5 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            Create an Event
          </h1>

          <p className="mt-3 text-gray-600 dark:text-gray-400">
            Bring people together and make a positive impact in your community.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-[#15171d] sm:p-8"
        >
          <div>
            <label
              htmlFor="title"
              className="mb-2 block text-sm font-semibold text-gray-800 dark:text-gray-200"
            >
              Event Title
            </label>

            <input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Community Tree Plantation"
              maxLength={100}
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-gray-700 dark:bg-[#0c0d10] dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-semibold text-gray-800 dark:text-gray-200"
            >
              Event Description
            </label>

            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your event and its purpose..."
              rows={5}
              maxLength={2000}
              required
              className="w-full resize-y rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-gray-700 dark:bg-[#0c0d10] dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="eventType"
              className="mb-2 block text-sm font-semibold text-gray-800 dark:text-gray-200"
            >
              Event Category
            </label>

            <select
              id="eventType"
              name="eventType"
              value={formData.eventType}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-gray-700 dark:bg-[#0c0d10] dark:text-white"
            >
              <option value="">Select an event category</option>
              <option value="Cleanup">Cleanup</option>
              <option value="Plantation">Plantation</option>
              <option value="Donation">Donation</option>
              <option value="Education">Education</option>
              <option value="Community Service">Community Service</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="thumbnail"
              className="mb-2 block text-sm font-semibold text-gray-800 dark:text-gray-200"
            >
              Event Thumbnail URL
            </label>

            <input
              id="thumbnail"
              name="thumbnail"
              type="url"
              value={formData.thumbnail}
              onChange={handleChange}
              placeholder="https://example.com/event-image.jpg"
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-gray-700 dark:bg-[#0c0d10] dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="location"
              className="mb-2 block text-sm font-semibold text-gray-800 dark:text-gray-200"
            >
              Event Location
            </label>

            <input
              id="location"
              name="location"
              type="text"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. Maijdee, Noakhali"
              maxLength={150}
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-gray-700 dark:bg-[#0c0d10] dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="date"
              className="mb-2 block text-sm font-semibold text-gray-800 dark:text-gray-200"
            >
              Event Date
            </label>

            <input
              id="date"
              name="date"
              type="date"
              min={getTomorrowDate()}
              value={formData.date}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-gray-700 dark:bg-[#0c0d10] dark:text-white"
            />

            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
              Select a date starting from tomorrow.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating Event..." : "Create Event"}
          </button>
        </form>
      </div>
    </section>
  );
}
