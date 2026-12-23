export function StageFrame({ label, index }: { label: string; index: string }) {
  return (
    <>
      {/* Outer hairline rounded cinema frame with 4 corner L-brackets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 sm:inset-5 rounded-[22px] border border-[#F3EED9]/12 z-[4]"
      >
        <i className="absolute -top-px -left-px h-5 w-5 border-t-2 border-l-2 border-emerald-400 rounded-tl-[22px]" />
        <i className="absolute -top-px -right-px h-5 w-5 border-t-2 border-r-2 border-emerald-400 rounded-tr-[22px]" />
        <i className="absolute -bottom-px -left-px h-5 w-5 border-b-2 border-l-2 border-emerald-400 rounded-bl-[22px]" />
        <i className="absolute -bottom-px -right-px h-5 w-5 border-b-2 border-r-2 border-emerald-400 rounded-br-[22px]" />
      </div>

      {/* Centered top chapter marker */}
      <div className="pointer-events-none absolute top-6 sm:top-8 left-1/2 -translate-x-1/2 z-[6] flex items-center gap-3 font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.2em] text-[#F3EED9]/85 whitespace-nowrap">
        <span className="h-px w-6 sm:w-10 bg-gradient-to-r from-transparent to-[#F3EED9]/45" aria-hidden="true" />
        <span className="tabular-nums text-emerald-400">{index}</span>
        <span>{label}</span>
        <span className="h-px w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#F3EED9]/45" aria-hidden="true" />
      </div>
    </>
  );
}
