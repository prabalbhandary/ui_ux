export default function PartnersStrip() {
  return (
    <div className="mt-2">
      <hr className="border-t border-gray-200 mb-6" />
      <p className="text-xs font-medium tracking-widest uppercase text-gray-400 text-center mb-6">
        Our Partners
      </p>
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="partner-logo flex flex-col items-center gap-1.5 cursor-pointer group transition-transform duration-200">
          {/* Cloud Education icon */}
          <svg width="40" height="32" viewBox="0 0 50 40" fill="none">
            <path d="..." fill="#1E5FBF" />
            <rect x="18" y="15" width="14" height="11" rx="2" fill="white" opacity="0.9"/>
            <path d="M21 18h8M21 21h6" stroke="#1E5FBF" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span className="text-[11px] text-gray-600 font-medium tracking-wide">Cloud Education</span>
        </div>
        {/* CMC */}
        <div className="partner-logo flex items-center gap-2 cursor-pointer transition-transform duration-200">
          <svg width="22" height="22" viewBox="0 0 30 30" fill="none">
            <path d="..." stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="text-xl font-bold text-gray-900 tracking-tight" style={{ fontFamily: "var(--font-syne)" }}>
            CMC
          </span>
        </div>
        {/* IT SNP */}
        <div className="partner-logo flex items-center gap-2 cursor-pointer transition-transform duration-200">
          <div className="w-9 h-9 rounded-full bg-gray-900 flex items-center justify-center">
            <span className="text-white text-xs font-bold" style={{ fontFamily: "var(--font-syne)" }}>IT</span>
          </div>
          <span className="text-base font-semibold text-gray-700 tracking-wide" style={{ fontFamily: "var(--font-syne)" }}>
            SNP
          </span>
        </div>
        {/* Zebec */}
        <div className="partner-logo flex items-center gap-2 cursor-pointer transition-transform duration-200">
          <svg width="28" height="22" viewBox="0 0 36 28" fill="none">
            <path d="..." stroke="#6366F1" strokeWidth="3" strokeLinecap="round" fill="none"/>
            <path d="..." stroke="#A78BFA" strokeWidth="3" strokeLinecap="round" fill="none"/>
          </svg>
          <span className="text-xl font-bold text-gray-900 tracking-tight" style={{ fontFamily: "var(--font-syne)" }}>
            Zebec
          </span>
        </div>
      </div>
    </div>
  );
}