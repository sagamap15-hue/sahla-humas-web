import { useState } from 'react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolio';

export function AboutSection() {
  const [portraitError, setPortraitError] = useState(false);
  const [badgeError, setBadgeError] = useState(false);

  return (
    <section id="tentang" className="border-b border-[#E3E6E1] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E3E6E1] bg-[#F2F6F3] p-4 sm:p-5">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-white">
                {!portraitError ? (
                  <img
                    src={PROFILE.aboutPhotoUrl}
                    alt={PROFILE.aboutPhotoAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#FDF3F5] p-6 text-center">
                    <span className="font-display text-3xl font-bold text-[#BA4361]">Sahla Aulia</span>
                    <span className="mt-2 text-sm text-[#525E57]">Humas &amp; Komunikasi Digital UNJ</span>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 text-xs text-[#525E57]">
                <span className="font-semibold text-[#214D3B]">{PROFILE.name}</span>
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#D65A78]">Tentang Saya ♡</p>
              <h2
                className="mt-2 font-display text-2xl font-bold tracking-tight text-[#1D2420] sm:text-3xl lg:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Senang berkarya, bekerja bareng tim, dan menjaga suasana tetap hangat &lt;3
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#525E57]">
                <p>
                  Halo, saya <strong className="font-semibold text-[#1D2420]">Sahla Aulia</strong>,
                  mahasiswa <strong className="font-semibold text-[#1D2420]">Humas dan Komunikasi Digital</strong> di{' '}
                  <strong className="font-semibold text-[#1D2420]">Universitas Negeri Jakarta (UNJ)</strong>.
                  Dalam keseharian, saya dikenal sebagai pribadi yang{' '}
                  <strong className="font-semibold text-[#2D6A4F]">ceria, dapat diandalkan, dan kalem</strong>.
                </p>
                <p>
                  Di luar tugas kuliah seputar Public Relations dan pengelolaan media sosial, saya paling menikmati waktu saat mengedit konten video, membuat{' '}
                  <strong className="font-semibold text-[#1D2420]">scrapbook</strong> penuh foto dan catatan kecil, mengikuti kegiatan{' '}
                  <strong className="font-semibold text-[#1D2420]">volunteer</strong> bersama anak-anak dan komunitas, serta ikut mengecat{' '}
                  <strong className="font-semibold text-[#1D2420]">mural tembok</strong> bareng teman-teman.
                </p>
              </div>
            </div>

            {/* Personality & Community Activity Cards */}
            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#E3E6E1] pt-6 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E3E6E1] bg-[#FAF9F7] p-4">
                <p className="text-xs font-semibold text-[#2D6A4F]">Pembawaan Diri</p>
                <p className="mt-1.5 font-display text-base font-semibold text-[#1D2420]">
                  Ceria · Dapat Diandalkan · Kalem
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#525E57]">
                  Suka menjaga kerja tim tetap nyaman, rapi, dan selesai tepat waktu &lt;3
                </p>
              </div>

              <div className="flex items-center gap-3.5 rounded-xl border border-[#E3E6E1] bg-[#FDF3F5] p-4">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#F8CED9] bg-white">
                  {!badgeError ? (
                    <img
                      src={PROFILE.volunteerBadgeUrl}
                      alt={PROFILE.volunteerBadgeAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setBadgeError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-white text-xs text-[#BA4361]">
                      Volunteer
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#BA4361]">Aktivitas Komunitas ♡</p>
                  <p className="mt-1 font-display text-sm font-semibold text-[#1D2420]">
                    Volunteer &amp; Mural Tembok
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#525E57]">
                    Aktif mendampingi kegiatan anak serta ikut pameran ruang publik Saling Sangga.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
