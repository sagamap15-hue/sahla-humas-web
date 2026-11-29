import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/portfolio';

const PROJECT_FILTERS: ProjectCategory[] = [
  'Semua',
  'Editing & Konten',
  'Scrapbook',
  'Volunteer',
  'Mural Tembok',
];

export function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('Semua');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const filteredProjects =
    selectedCategory === 'Semua'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  const markImageError = (id: string) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="karya" className="border-b border-[#E3E6E1] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#D65A78]">Karya &amp; Kegiatan ♡</p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#1D2420] sm:text-3xl lg:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Dokumentasi editing, scrapbook, volunteer, dan mural tembok yang pernah saya ikuti.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori karya"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-xl border border-[#E3E6E1] bg-[#FAF9F7] p-1"
          >
            {PROJECT_FILTERS.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-[#D65A78] text-white'
                      : 'text-[#525E57] hover:bg-white hover:text-[#1D2420]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => {
            const hasError = Boolean(imageErrors[project.id]);
            const isPink = project.accent === 'pink';
            const isContain = project.imageFit === 'contain';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E3E6E1] bg-[#FAF9F7] transition-colors hover:border-[#C5DACB]"
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Lihat detail karya ${project.title}`}
                  className="flex h-full flex-col text-left focus-visible:outline-none"
                >
                  {/* Visual Media Container */}
                  <div
                    className={`aspect-[4/3] w-full overflow-hidden border-b border-[#E3E6E1] ${
                      isContain ? 'bg-[#F2F6F3] p-3' : 'bg-[#F2F6F3]'
                    }`}
                  >
                    {!hasError ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => markImageError(project.id)}
                        className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                          isContain ? 'object-contain rounded-lg' : 'object-cover'
                        }`}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#FDF3F5] p-6 text-center">
                        <span className="font-display text-lg font-bold text-[#BA4361]">
                          {project.title}
                        </span>
                        <span className="mt-1 text-xs text-[#525E57]">{project.category}</span>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-[#525E57]">
                        <span
                          className={
                            isPink ? 'font-semibold text-[#BA4361]' : 'font-semibold text-[#2D6A4F]'
                          }
                        >
                          {project.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-[#1D2420] transition-colors group-hover:text-[#2D6A4F]">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#525E57]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#E3E6E1] pt-4 text-xs font-semibold text-[#1D2420]">
                      <span>{project.role}</span>
                      <span className="inline-flex items-center gap-1 text-[#2D6A4F] transition-colors group-hover:text-[#D65A78]">
                        <span>Lihat Ceritanya</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Lightbox / Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D2420]/70 p-4 backdrop-blur-xs"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E3E6E1] bg-white p-5 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E3E6E1] pb-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#525E57]">
                  <span className="font-semibold text-[#D65A78]">{activeProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.role}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeProject.year}</span>
                </div>
                <h3
                  id="modal-project-title"
                  className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#1D2420] sm:text-2xl"
                >
                  {activeProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Tutup pratinjau karya"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E3E6E1] bg-[#FAF9F7] text-[#1D2420] transition-colors hover:bg-[#FDF3F5] hover:text-[#BA4361]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              className={`mt-5 w-full overflow-hidden rounded-xl border border-[#E3E6E1] bg-[#F2F6F3] ${
                activeProject.imageFit === 'contain' ? 'max-h-[440px] p-3' : 'aspect-[4/3]'
              }`}
            >
              {!imageErrors[activeProject.id] ? (
                <img
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className={`w-full ${
                    activeProject.imageFit === 'contain'
                      ? 'mx-auto max-h-[410px] object-contain rounded-lg'
                      : 'h-full object-cover'
                  }`}
                />
              ) : (
                <div className="flex h-64 w-full items-center justify-center bg-[#FDF3F5] p-6 text-center">
                  <span className="font-display text-lg font-bold text-[#BA4361]">
                    {activeProject.title}
                  </span>
                </div>
              )}
            </div>

            {activeProject.secondaryImage && (
              <div className="mt-4 overflow-hidden rounded-xl border border-[#E3E6E1] bg-[#FDF3F5] p-3">
                <p className="mb-2 text-xs font-semibold text-[#BA4361]">
                  Foto Pendukung Kegiatan
                </p>
                <img
                  src={activeProject.secondaryImage}
                  alt={activeProject.secondaryImageAlt ?? activeProject.title}
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-80 w-auto rounded-lg object-contain"
                />
              </div>
            )}

            <div className="mt-6 space-y-5">
              <div>
                <h4 className="font-display text-sm font-semibold text-[#2D6A4F]">
                  Cerita Singkat &lt;3
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#525E57] sm:text-base">
                  {activeProject.story}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-[#E3E6E1] pt-5 sm:grid-cols-2">
                <div>
                  <h4 className="font-display text-xs font-semibold text-[#1D2420]">
                    Yang Dikerjakan
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#525E57]">
                    {activeProject.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-xs font-semibold text-[#1D2420]">
                    Alat &amp; Pendekatan
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#525E57]">
                    {activeProject.tools.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
