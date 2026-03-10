"use client";
import { useState, useRef, useEffect } from "react";

function useCountUp(target: number, duration = 1800) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          const step = target / (duration / 16);
          let cur = 0;
          const t = setInterval(() => {
            cur += step;
            if (cur >= target) {
              cur = target;
              clearInterval(t);
            }
            setCount(Math.floor(cur));
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return { count, ref };
}

function AnimatedCounter({ target, className = "" }: { target: number; className?: string }) {
  const { count, ref } = useCountUp(target);
  return <span ref={ref} className={className}>{String(count).padStart(2, "0")}</span>;
}

export default function CoursesSection() {
  return (
    <section className="flex flex-col gap-6 lg:pt-4">
      {/* Eyebrow */}
      <div>
        <p className="text-gray-500 text-sm mb-1">
          Explore our classes and master trending skills!
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-2xl font-bold" style={{ fontFamily: "var(--font-syne)" }}>
            Dive Into
          </span>
          <span className="text-2xl font-bold" style={{ fontFamily: "var(--font-syne)", color: "#1DBF73" }}>
            What&apos;s Hot Right Now!
          </span>
          <span className="text-2xl">🔥</span>
        </div>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-start">
        {/* Main red card */}
        <div className="relative rounded-3xl overflow-hidden p-6 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl">
          <div className="absolute -top-14 -right-14 w-52 h-52 rounded-full bg-white/[0.06] pointer-events-none" />
          <div className="flex justify-end">
            <a
              href="#"
              className="flex items-center gap-1.5 text-white/90 hover:text-white text-sm font-medium transition-colors"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              View all Courses
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
          <div className="flex gap-3 my-6 flex-wrap">
            {[{ emoji: "⚛️" }, { emoji: "🏷️" }, { emoji: "💚" }, { emoji: "🎨" }].map((icon, i) => (
              <div key={i} className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-lg bg-white/15 backdrop-blur-[4px]">
                {icon.emoji}
              </div>
            ))}
          </div>

          <div className="flex items-end gap-4 flex-wrap">
            <div className="flex items-start leading-none">
              <span className="text-[#C0392B] font-bold" style={{ fontFamily: "var(--font-syne)", fontWeight: 800, fontSize: "clamp(30px,5vw,50px)", lineHeight: 1 }}>
                <AnimatedCounter target={23} />
              </span>
              <span className="text-[#C0392B] text-3xl mt-2 ml-0.5" style={{ fontFamily: "var(--font-syne)", fontWeight: 800, fontSize: "clamp(30px,5vw,50px)", lineHeight: 1 }}>
                +
              </span>
            </div>
            <div className="pb-2">
              <p className="text-[#C0392B] font-bold text-xl leading-tight" style={{ fontFamily: "var(--font-syne)" }}>
                All Courses
              </p>
              <p className="text-[#C0392B] text-sm mt-0.5">
                courses you&apos;re powering<br />through right now.
              </p>
            </div>
          </div>
        </div>

        {/* Stat cards */}
        <StatCard title={["Upcoming", "Courses"]} desc="exciting new courses waiting to boost your skills." target={5} />
        <StatCard title={["Ongoing", "Courses"]} desc="currently happening—don't miss out on the action!" target={10} />
      </div>
    </section>
  );
}

function StatCard({ title, desc, target }: { title: [string, string]; desc: string; target: number }) {
  return (
    <div className="rounded-3xl flex flex-col justify-between p-5 w-full sm:w-[160px] transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex flex-col gap-1">
        <p className="font-bold text-xl leading-tight" style={{ fontFamily: "var(--font-syne)", color: "#C0392B" }}>
          {title[0]}<br />{title[1]}
        </p>
        <p className="text-sm mt-2 leading-snug" style={{ color: "#C0392B", opacity: 0.75 }}>
          {desc}
        </p>
      </div>
      <div className="flex items-start leading-none mt-4">
        <span style={{ fontFamily: "var(--font-syne)", fontWeight: 800, fontSize: "clamp(56px,7vw,80px)", lineHeight: 1, color: "#C0392B" }}>
          <AnimatedCounter target={target} />
        </span>
        <span style={{ fontFamily: "var(--font-syne)", fontWeight: 800, fontSize: "clamp(28px,3.5vw,36px)", lineHeight: 1, color: "#C0392B", marginTop: "8px" }}>
          +
        </span>
      </div>
    </div>
  );
}