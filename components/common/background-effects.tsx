"use client";

export function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="premium-grid absolute inset-0 opacity-[0.35] dark:opacity-[0.2]" />
      <div className="premium-dots absolute inset-0 opacity-[0.25] dark:opacity-[0.15]" />
      <div className="premium-noise absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" />
      <div className="premium-blob premium-blob-1" />
      <div className="premium-blob premium-blob-2" />
      <div className="premium-blob premium-blob-3" />
    </div>
  );
}
