import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function HeroSection() {
  const [profileError, setProfileError] = useState(false);
  const [catError, setCatError] = useState(false);

  return (
    <section
      id="beranda"
      className="relative overflow-hidden border-b border-[#E3E6E1] bg-[#FAF9F7]"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Prominent Modern Sans-Serif Name + Intro */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            {/* Unboxed Metadata Line */}
            <div className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#525E57] sm:text-sm">
              <span className="text-[#2D6A4F] font-semibold">Portofolio Pribadi</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.program}</span>
              <span aria-hidden="true">·</span>
              <span>UNJ</span>
            </div>

            {/* Enlarged Modern Sans-Serif Name */}
            <h1
              className="font-display font-extrabold tracking-tight text-[#1D2420] leading-[1.03]"
              style={{
                fontSize: 'clamp(3rem, 7vw, 5.25rem)',
                textWrap: 'balance',
              }}
            >
              {PROFILE.name}
            </h1>

            <p className="mt-4 font-display text-lg font-semibold text-[#D65A78] sm:text-xl">
              Ceria, Dapat Diandalkan, &amp; Kalem
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#525E57] sm:text-[17px]">
              {PROFILE.headlineIntro}
            </p>

            {/* Primary CTA + Secondary Link */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#karya"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2D6A4F] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#214D3B]"
              >
                <span>Lihat Karya Pilihan</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#kontak"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E3E6E1] bg-white px-5 py-3 text-sm font-semibold text-[#1D2420] whitespace-nowrap shrink-0 transition-colors hover:border-[#D65A78] hover:bg-[#FDF3F5] hover:text-[#BA4361]"
              >
                <Mail className="h-4 w-4 text-[#D65A78]" aria-hidden="true" />
                <span>Sapa via Email</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Circular Profile Photo + Cute Cat Illustration */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto flex max-w-md flex-col items-center rounded-2xl border border-[#E3E6E1] bg-white p-6 sm:p-8">
              {/* Circular Profile Photo */}
              <div className="relative">
                <div className="h-52 w-52 overflow-hidden rounded-full border-4 border-[#F2F6F3] ring-2 ring-[#F8CED9] sm:h-60 sm:w-60">
                  {!profileError ? (
                    <img
                      src={PROFILE.photoUrl}
                      alt={PROFILE.photoAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setProfileError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#F2F6F3] text-center p-4">
                      <span className="font-display text-2xl font-bold text-[#2D6A4F]">SA</span>
                      <span className="mt-1 text-xs text-[#525E57]">{PROFILE.name}</span>
                    </div>
                  )}
                </div>

                {/* Cat Illustration Companion Frame */}
                <div className="mt-5 flex items-center gap-4 rounded-xl border border-[#E3E6E1] bg-[#FDF3F5] p-3">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-white bg-white">
                    {!catError ? (
                      <img
                        src={PROFILE.catImageUrl}
                        alt={PROFILE.catImageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setCatError(true)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#FCE7EC] text-xs font-semibold text-[#BA4361]">
                        Kucing
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-[#1D2420]">
                      Teman Studio Kecil
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-[#525E57]">
                      Penyuka kucing, gambar sketsa, dan suasana kerja yang tenang.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Summary Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E3E6E1] pt-8 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium text-[#525E57]">Program Studi</p>
            <p className="mt-1 font-display text-base font-semibold text-[#1D2420]">
              {PROFILE.program} · UNJ
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#525E57]">Fokus Utama</p>
            <p className="mt-1 font-display text-base font-semibold text-[#1D2420]">
              Public Relations · Media Sosial · Konten
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#525E57]">Minat Kreatif</p>
            <p className="mt-1 font-display text-base font-semibold text-[#1D2420]">
              Fotografi · Editing · Menggambar
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
