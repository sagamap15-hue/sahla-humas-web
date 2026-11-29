import { useState } from 'react';
import { motion } from 'motion/react';
import { SKILLS, type SkillCategory } from '../data/portfolio';

const FILTER_OPTIONS: { id: SkillCategory; label: string }[] = [
  { id: 'semua', label: 'Semua Keahlian' },
  { id: 'komunikasi', label: 'Komunikasi & PR' },
  { id: 'visual', label: 'Kreatif & Visual' },
];

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillCategory>('semua');

  const visibleSkills =
    activeFilter === 'semua'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeFilter);

  return (
    <section id="keahlian" className="border-b border-[#E3E6E1] bg-[#FAF9F7] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#2D6A4F]">Keahlian</p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#1D2420] sm:text-3xl lg:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Komunikasi digital yang terstruktur dan kepekaan visual yang kreatif.
            </h2>
          </div>

          {/* Interactive Segmented Filter */}
          <div
            role="tablist"
            aria-label="Filter kategori keahlian"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-xl border border-[#E3E6E1] bg-white p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-[#2D6A4F] text-white'
                      : 'text-[#525E57] hover:bg-[#F2F6F3] hover:text-[#1D2420]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((skill, index) => {
            const isGreen = skill.accent === 'green';
            return (
              <motion.article
                key={skill.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between rounded-2xl border border-[#E3E6E1] bg-white p-6 transition-colors hover:border-[#C5DACB]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`font-display text-sm font-bold tabular-nums ${
                        isGreen ? 'text-[#2D6A4F]' : 'text-[#D65A78]'
                      }`}
                    >
                      {skill.number}.
                    </span>
                    <span className="text-xs font-medium text-[#525E57]">
                      {skill.categoryLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[#1D2420]">
                    {skill.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#525E57]">
                    {skill.description}
                  </p>
                </div>

                {/* Unboxed Metadata Highlights */}
                <div className="mt-6 border-t border-[#E3E6E1] pt-4 text-xs font-medium text-[#525E57]">
                  {skill.highlights.map((item, idx) => (
                    <span key={item}>
                      <span className={isGreen ? 'text-[#214D3B]' : 'text-[#BA4361]'}>
                        {item}
                      </span>
                      {idx < skill.highlights.length - 1 && (
                        <span aria-hidden="true" className="mx-2 text-[#C5DACB]">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
