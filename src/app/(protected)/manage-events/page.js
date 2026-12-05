"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const EMPTY_FORM = {
  title: "",
  description: "",
  eventType: "",
  thumbnail: "",
  location: "",
  date: "",
};

function getTomorrowDate() {
  const date = new Date();
  date.setDate(date.getDate() + 1);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function ManageEventsPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [editingEvent, setEditingEvent] = useState(null);
  const [confirmDeleteEvent, setConfirmDeleteEvent] = useState(null);

  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [formData, setFormData] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState("");

  const userEmail = session?.user?.email;

  // Redirect logged-out users to the login page.
  useEffect(() => {
    if (!isPending && !userEmail) {
      router.replace("/login");
    }
  }, [isPending, userEmail, router]);

  const fetchMyEvents = useCallback(async () => {
    if (!userEmail) return;

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/my-events/${encodeURIComponent(userEmail)}`,
        {
          credentials: "include",
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not load your events.");
      }

      const myEvents = Array.isArray(result.events)
        ? result.events
        : Array.isArray(result.data)
          ? result.data
          : [];

      setEvents(myEvents);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, [userEmail]);

  useEffect(() => {
    if (!isPending && userEmail) {
      fetchMyEvents();
    }
  }, [isPending, userEmail, fetchMyEvents]);

  const startEditing = (event) => {
    setEditingEvent(event);

    setFormData({
      title: event.title || "",
      description: event.description || "",
      eventType: event.eventType || "",
      thumbnail: event.thumbnail || "",
      location: event.location || "",
      date: event.date ? String(event.date).slice(0, 10) : "",
    });

    setFormError("");
    setError("");
    setMessage("");
  };

  const closeEditModal = () => {
    if (saving) return;

    setEditingEvent(null);
    setFormData(EMPTY_FORM);
    setFormError("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormError("");
  };

  const handleUpdate = async (event) => {
    event.preventDefault();
    setFormError("");
    setMessage("");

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
      setFormError("Please complete all fields.");
      return;
    }

    if (date < getTomorrowDate()) {
      setFormError("Please select a future event date.");
      return;
    }

    try {
      const imageUrl = new URL(thumbnail.trim());

      if (!["http:", "https:"].includes(imageUrl.protocol)) {
        setFormError("Please enter a valid image URL.");
        return;
      }
    } catch {
      setFormError("Please enter a valid image URL.");
      return;
    }

    try {
      setSaving(true);

      const response = await fetch(`${API_URL}/events/${editingEvent._id}`, {
        method: "PATCH",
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
        throw new Error(result.message || "Could not update the event.");
      }

      setEditingEvent(null);
      setFormData(EMPTY_FORM);
      setMessage("Event updated successfully.");

      await fetchMyEvents();
    } catch (err) {
      setFormError(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDeleteEvent) return;

    try {
      setDeleting(true);
      setError("");
      setMessage("");

      const response = await fetch(
        `${API_URL}/events/${confirmDeleteEvent._id}`,
        {
          method: "DELETE",
          credentials: "include",
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not delete the event.");
      }

      setConfirmDeleteEvent(null);
      setMessage("Event deleted successfully.");

      await fetchMyEvents();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setDeleting(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-gray-700 dark:bg-[#0c0d10] dark:text-white";

  // Wait for the authentication check before rendering the page.
  if (isPending || !userEmail) {
    return (
      <section className="min-h-screen bg-gray-50 px-4 py-12 dark:bg-[#0c0d10]">
        {userEmail ? (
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
        ) : null}
      </section>
    );
  }

  if (loading) {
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
        {/* Page Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
              YOUR DASHBOARD
            </p>

            <h1 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
              Manage Events
            </h1>

            <p className="mt-3 text-gray-600 dark:text-gray-400">
              View, update, and manage the events you have created.
            </p>
          </div>

          <Link
            href="/create-event"
            className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700"
          >
            + Create New Event
          </Link>
        </div>

        {/* Success Message */}
        {message && (
          <div
            role="status"
            className="mb-6 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-300"
          >
            {message}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300"
          >
            {error}
          </div>
        )}

        {/* Events */}
        {events.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center dark:border-gray-700 dark:bg-[#15171d]">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              You have not created any events yet.
            </h2>

            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Create your first event and bring your community together.
            </p>

            <Link
              href="/create-event"
              className="mt-6 inline-flex rounded-lg bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700"
            >
              Create an Event
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <article
                key={event._id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-gray-800 dark:bg-[#15171d]"
              >
                <img
                  src={event.thumbnail}
                  alt={event.title}
                  className="h-48 w-full object-cover"
                />

                <div className="p-5">
                  <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                    {event.eventType}
                  </span>

                  <h2 className="mt-3 line-clamp-1 text-xl font-bold text-gray-900 dark:text-white">
                    {event.title}
                  </h2>

                  <p className="mt-2 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
                    {event.description}
                  </p>

                  <div className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <p>📍 {event.location}</p>
                    <p>
                      📅{" "}
                      {event.date
                        ? String(event.date).slice(0, 10)
                        : "Date not available"}
                    </p>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => startEditing(event)}
                      className="rounded-lg border border-emerald-600 px-3 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/30"
                    >
                      Edit Event
                    </button>

                    <button
                      type="button"
                      onClick={() => setConfirmDeleteEvent(event)}
                      className="rounded-lg border border-red-300 px-3 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/30"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Edit Event Modal */}
      {editingEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-6"
          onClick={closeEditModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-event-title"
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-gray-200 bg-white p-5 shadow-2xl dark:border-gray-800 dark:bg-[#15171d] sm:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  EVENT MANAGEMENT
                </p>

                <h2
                  id="edit-event-title"
                  className="mt-1 text-2xl font-bold text-gray-900 dark:text-white"
                >
                  Edit Event
                </h2>

                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Update your event information below.
                </p>
              </div>

              <button
                type="button"
                onClick={closeEditModal}
                disabled={saving}
                aria-label="Close edit dialog"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xl text-gray-600 transition hover:bg-gray-200 disabled:opacity-50 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleUpdate} className="space-y-5">
              <div>
                <label
                  htmlFor="edit-title"
                  className="mb-2 block text-sm font-semibold text-gray-800 dark:text-gray-200"
                >
                  Event Title
                </label>

                <input
                  id="edit-title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  maxLength={100}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="edit-description"
                  className="mb-2 block text-sm font-semibold text-gray-800 dark:text-gray-200"
                >
                  Description
                </label>

                <textarea
                  id="edit-description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  maxLength={2000}
                  required
                  className={`${inputClass} resize-y`}
                />
              </div>

              <div>
                <label
                  htmlFor="edit-eventType"
                  className="mb-2 block text-sm font-semibold text-gray-800 dark:text-gray-200"
                >
                  Event Category
                </label>

                <select
                  id="edit-eventType"
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  required
                  className={inputClass}
                >
                  <option value="">Select category</option>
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
                  htmlFor="edit-thumbnail"
                  className="mb-2 block text-sm font-semibold text-gray-800 dark:text-gray-200"
                >
                  Thumbnail URL
                </label>

                <input
                  id="edit-thumbnail"
                  name="thumbnail"
                  type="url"
                  value={formData.thumbnail}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="edit-location"
                  className="mb-2 block text-sm font-semibold text-gray-800 dark:text-gray-200"
                >
                  Location
                </label>

                <input
                  id="edit-location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  maxLength={150}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="edit-date"
                  className="mb-2 block text-sm font-semibold text-gray-800 dark:text-gray-200"
                >
                  Event Date
                </label>

                <input
                  id="edit-date"
                  name="date"
                  type="date"
                  min={getTomorrowDate()}
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              {formError && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300"
                >
                  {formError}
                </div>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-gray-200 pt-5 dark:border-gray-800 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeEditModal}
                  disabled={saving}
                  className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:opacity-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? "Saving Changes..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDeleteEvent && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => !deleting && setConfirmDeleteEvent(null)}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-event-title"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl dark:border-gray-800 dark:bg-[#15171d] sm:p-7"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-xl text-red-600 dark:bg-red-950/40 dark:text-red-400">
              !
            </div>

            <h2
              id="delete-event-title"
              className="text-xl font-bold text-gray-900 dark:text-white"
            >
              Delete this event?
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-gray-900 dark:text-white">
                {confirmDeleteEvent.title}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setConfirmDeleteEvent(null)}
                disabled={deleting}
                className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:opacity-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {deleting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
