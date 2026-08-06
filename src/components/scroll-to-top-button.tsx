"use client";

export function ScrollToTopButton() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-7 right-7 z-20 grid size-14 place-items-center rounded-full bg-white text-[#80aafb] shadow-[0_2px_5px_rgba(0,0,0,0.3)] transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#80aafb] lg:bottom-20 lg:right-10"
      aria-label="ページ先頭へ戻る"
    >
      <svg width="31" height="35" viewBox="0 0 31 35" fill="none" aria-hidden="true">
        <path d="M15.5 32V4M15.5 4 3.5 16M15.5 4l12 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
