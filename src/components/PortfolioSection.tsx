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
  'Menggambar',
  'Fotografi',
  'Komunikasi & Editing',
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
            <p className="text-xs font-semibold tracking-wide text-[#D65A78]">Portofolio Karya</p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#1D2420] sm:text-3xl lg:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Tiga karya pilihan dari ruang gambar, lensa kamera, dan strategi digital.
            </h2>
          </div>

          {/* Interactive Filter Controls */}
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
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const hasError = Boolean(imageErrors[project.id]);
            const isPink = project.accent === 'pink';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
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
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E3E6E1] bg-[#F2F6F3]">
                    {!hasError ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => markImageError(project.id)}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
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
                        <span className={isPink ? 'text-[#BA4361] font-semibold' : 'text-[#2D6A4F] font-semibold'}>
                          {project.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-[#1D2420] group-hover:text-[#2D6A4F] transition-colors">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#525E57]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#E3E6E1] pt-4 text-xs font-semibold text-[#1D2420]">
                      <span>{project.role}</span>
                      <span className="inline-flex items-center gap-1 text-[#2D6A4F] group-hover:text-[#D65A78] transition-colors">
                        <span>Detail Karya</span>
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

            <div className="mt-5 aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E3E6E1] bg-[#F2F6F3]">
              {!imageErrors[activeProject.id] ? (
                <img
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#FDF3F5] p-6 text-center">
                  <span className="font-display text-lg font-bold text-[#BA4361]">
                    {activeProject.title}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h4 className="font-display text-sm font-semibold text-[#2D6A4F]">
                  Cerita &amp; Pendekatan Karya
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#525E57] sm:text-base">
                  {activeProject.story}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-[#E3E6E1] pt-5 sm:grid-cols-2">
                <div>
                  <h4 className="font-display text-xs font-semibold text-[#1D2420]">
                    Hasil Utama
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#525E57]">
                    {activeProject.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-xs font-semibold text-[#1D2420]">
                    Media &amp; Perangkat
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
