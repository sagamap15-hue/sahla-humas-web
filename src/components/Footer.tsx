import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[#E3E6E1] bg-white py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-[#525E57] sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <span className="font-display font-semibold text-[#1D2420]">{PROFILE.name}</span>
          <span aria-hidden="true" className="mx-2">·</span>
          <span>{PROFILE.program} UNJ</span>
          <span aria-hidden="true" className="ml-1.5 text-[#D65A78]">&lt;3</span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href="#beranda"
            className="font-medium text-[#2D6A4F] transition-colors hover:text-[#D65A78] whitespace-nowrap shrink-0"
          >
            Kembali ke atas
          </a>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">© 2026 Sahla Aulia</span>
        </div>
      </div>
    </footer>
  );
}
