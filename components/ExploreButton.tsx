"use client";

export default function ExploreButton() {
  return (
    <button
      className="flex-shrink-0 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-transform duration-200 shadow-md hover:-translate-y-0.5"
      style={{ background: "#E0281A" }}
      onMouseOver={(e) => (e.currentTarget.style.background = "#C01F14")}
      onMouseOut={(e) => (e.currentTarget.style.background = "#E0281A")}
    >
      Explore →
    </button>
  );
}