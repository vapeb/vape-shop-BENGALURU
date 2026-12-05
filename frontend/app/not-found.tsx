import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-white px-4 py-20 text-center">
      <span className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-red-700">
        404 • Page Not Found
      </span>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
        This page could not be found
      </h1>
      <p className="mt-3 max-w-md text-sm text-neutral-600 sm:text-base">
        Return to the Vape Shop Bangalore homepage to browse authentic devices, pod kits,
        and same-day Bengaluru delivery zones.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700"
      >
        Back to Homepage
      </Link>
    </main>
  );
}
