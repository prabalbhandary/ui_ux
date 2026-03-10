import Navbar from "@/components/Navbar";
import CoursesSection from "@/components/CoursesSection";
import PartnersStrip from "@/components/PartnersStrip";
import HeroDragSlider from "@/components/HeroDragSlider";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-screen-xl mx-auto px-4 md:px-8 lg:px-12 py-8 lg:py-12">
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start"
          style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}
        >
          {/* Left Panel */}
          <div className="flex flex-col gap-6 min-w-0">
            <div className="grid grid-cols-2 gap-4 items-start">
              <p className="text-gray-500 text-[14px] leading-relaxed">
                Experience our expert solutions tailored to enhance your business
                with top-tier design, development, and animation.
              </p>

              <div className="flex flex-col gap-6 min-w-0 max-w-full overflow-hidden">
                <h1
                  className="font-extrabold leading-tight whitespace-nowrap overflow-hidden text-ellipsis"
                  style={{ fontSize: "clamp(3rem, 9vw, 6rem)" }}
                >
                  UI/UX
                </h1>
                <h1
                  className="font-extrabold leading-tight whitespace-nowrap overflow-hidden text-ellipsis text-4xl"
                >
                  Development
                </h1>
                <h1
                  className="font-extrabold leading-tight whitespace-nowrap overflow-hidden text-ellipsis text-4xl"
                >
                  Blockchain
                </h1>
              </div>
            </div>

            <button className="w-fit bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-medium px-5 py-2 rounded-lg transition-all duration-200 hover:-translate-y-0.5 shadow-md">
              Services
            </button>

            <HeroDragSlider />
            <PartnersStrip />
          </div>

          {/* Right Panel */}
          <div className="min-w-0">
            <CoursesSection />
          </div>
        </div>
      </main>
    </div>
  );
}