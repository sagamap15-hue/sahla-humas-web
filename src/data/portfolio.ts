import catIllustrationImg from '../assets/images/cute_cat_illustration_1795943105045.jpg';
import drawingPortfolioImg from '../assets/images/work_drawing_sketchbook_1795943105901.jpg';
import photographyPortfolioImg from '../assets/images/work_campus_photography_1795943106399.jpg';
import prCampaignPortfolioImg from '../assets/images/work_pr_content_editing_1795943107067.jpg';

export type SkillCategory = 'semua' | 'komunikasi' | 'visual';

export interface SkillItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<SkillCategory, 'semua'>;
  categoryLabel: string;
  description: string;
  highlights: string[];
  accent: 'green' | 'pink';
}

export type ProjectCategory = 'Semua' | 'Menggambar' | 'Fotografi' | 'Komunikasi & Editing';

export interface PortfolioProject {
  id: string;
  number: string;
  title: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  year: string;
  role: string;
  image: string;
  imageAlt: string;
  summary: string;
  story: string;
  tools: string[];
  deliverables: string[];
  accent: 'green' | 'pink';
}

export const PROFILE = {
  name: 'Sahla Aulia',
  program: 'Humas dan Komunikasi Digital',
  university: 'Universitas Negeri Jakarta (UNJ)',
  location: 'Jakarta, Indonesia',
  traits: ['Ceria', 'Dapat Diandalkan', 'Kalem'],
  headlineIntro:
    'Mahasiswa Humas dan Komunikasi Digital UNJ yang memadukan strategi komunikasi yang hangat dengan kepekaan visual lewat fotografi, editing, dan menggambar.',
  photoUrl: '/assets/aistudio/IMG_4939_e7cc41d4.jpeg',
  photoAlt: 'Foto profil Sahla Aulia',
  catImageUrl: catIllustrationImg,
  catImageAlt: 'Ilustrasi kucing lembut bersama tanaman hijau dan bunga merah muda',
  email: 'sagamap15@gmail.com',
  instagramHandle: '@shlaauliaa',
  instagramUrl: 'https://www.instagram.com/shlaauliaa/',
  linkedinLabel: 'Sahla Aulia — LinkedIn',
  linkedinUrl: 'https://www.linkedin.com/in/sahla-aulia/',
};

export const SKILLS: SkillItem[] = [
  {
    id: 'public-relations',
    number: '01',
    title: 'Public Relations',
    category: 'komunikasi',
    categoryLabel: 'Komunikasi & Strategi',
    description:
      'Merancang komunikasi publik yang tulus dan terstruktur—mulai dari penulisan siaran pers, manajemen relasi audiens, hingga menjaga citra positif secara konsisten.',
    highlights: ['Penulisan Siaran Pers', 'Komunikasi Strategis', 'Relasi Publik'],
    accent: 'green',
  },
  {
    id: 'social-media',
    number: '02',
    title: 'Social Media Management',
    category: 'komunikasi',
    categoryLabel: 'Komunikasi & Strategi',
    description:
      'Mengelola ritme publikasi media sosial secara teratur dengan kalender editorial, riset tren audiens muda, dan interaksi komunitas yang ramah.',
    highlights: ['Kalender Konten', 'Analisis Engagement', 'Komunitas Digital'],
    accent: 'pink',
  },
  {
    id: 'content-creation',
    number: '03',
    title: 'Content Creation',
    category: 'komunikasi',
    categoryLabel: 'Komunikasi & Strategi',
    description:
      'Mengubah ide sederhana menjadi narasi visual dan tulisan yang relevan, komunikatif, serta mudah dinikmati di berbagai kanal digital.',
    highlights: ['Copywriting', 'Storytelling Digital', 'Konsep Kampanye'],
    accent: 'green',
  },
  {
    id: 'photography',
    number: '04',
    title: 'Fotografi',
    category: 'visual',
    categoryLabel: 'Kreatif & Visual',
    description:
      'Menangkap momen keseharian, kegiatan kampus, dan potret human-interest dengan komposisi bersih serta pemanfaatan cahaya alami yang menenangkan.',
    highlights: ['Dokumentasi Kegiatan', 'Pencahayaan Alami', 'Komposisi Editorial'],
    accent: 'pink',
  },
  {
    id: 'editing',
    number: '05',
    title: 'Editing',
    category: 'visual',
    categoryLabel: 'Kreatif & Visual',
    description:
      'Menyelaraskan tone warna foto dan alur video pendek agar pesan komunikasi tersampaikan rapi, estetis, dan nyaman dipandang.',
    highlights: ['Color Grading Lembut', 'Short-Form Video', 'Kurasi Feed Visual'],
    accent: 'green',
  },
  {
    id: 'drawing',
    number: '06',
    title: 'Menggambar',
    category: 'visual',
    categoryLabel: 'Kreatif & Visual',
    description:
      'Menyalurkan imajinasi lewat sketsa manual dan ilustrasi bertema botani, karakter manis, hingga kucing—memberi sentuhan personal pada karya visual.',
    highlights: ['Sketsa & Fine-Liner', 'Ilustrasi Karakter', 'Eksplorasi Palet Warna'],
    accent: 'pink',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'drawing-catatan-pagi',
    number: '01',
    title: 'Seri Ilustrasi "Catatan Pagi & Flora"',
    category: 'Menggambar',
    year: '2026',
    role: 'Ilustrator & Kreator',
    image: drawingPortfolioImg,
    imageAlt: 'Buku sketsa terbuka berisi gambar tangan bunga mawar liar, daun hijau sage, dan karakter hewan menggemaskan',
    summary:
      'Koleksi sketsa manual dan ilustrasi warna bertema botani serta karakter menggemaskan dengan nuansa hijau sage dan merah muda lembut.',
    story:
      'Menggambar adalah ruang tenang bagi saya untuk menjaga kepekaan warna dan detail. Dalam seri buku sketsa ini, saya menggabungkan garis fine-liner yang rapi dengan sapuan pensil warna lembut—menciptakan suasana ceria namun tetap kalem seperti teman bercerita di pagi hari.',
    tools: ['Fine-Liner Ink', 'Pensil Warna', 'Kertas Sketsa Bertekstur'],
    deliverables: ['12 Halaman Ilustrasi Botani', 'Eksplorasi Karakter Lucu', 'Palet Warna Pink & Hijau'],
    accent: 'pink',
  },
  {
    id: 'photography-studio-kampus',
    number: '02',
    title: 'Dokumentasi Visual Studio Komunikasi UNJ',
    category: 'Fotografi',
    year: '2026',
    role: 'Fotografer & Visual Storyteller',
    image: photographyPortfolioImg,
    imageAlt: 'Meja studio komunikasi kampus dengan kamera mirrorless, roll film, tanaman hijau, dan buku catatan merah muda di dekat jendela',
    summary:
      'Rangkaian foto editorial yang merekam keseharian mahasiswa Humas dan proses penyusunan strategi komunikasi dengan pencahayaan alami.',
    story:
      'Melalui pendekatan dokumenter yang tenang, proyek fotografi ini menyoroti sisi manusiawi di balik ruang kerja komunikasi: catatan tangan, kamera, dan elemen hijau alami yang menciptakan suasana kolaboratif yang hangat dan dapat diandalkan.',
    tools: ['Kamera Mirrorless 35mm', 'Pencahayaan Alami', 'Color Grading'],
    deliverables: ['15 Foto Editorial Kampus', 'Kurasi Cerita Visual', 'Tone Warna Konsisten'],
    accent: 'green',
  },
  {
    id: 'pr-digital-campaign',
    number: '03',
    title: 'Kampanye Humas Digital & Moodboard Konten',
    category: 'Komunikasi & Editing',
    year: '2026',
    role: 'Digital PR & Content Creator',
    image: prCampaignPortfolioImg,
    imageAlt: 'Spread buku strategi Digital PR, moodboard konten media sosial, dan palet warna hijau sage serta pink pastel',
    summary:
      'Perancangan strategi Public Relations digital, penyusunan moodboard konten media sosial, serta penyuntingan materi publikasi editorial.',
    story:
      'Proyek akademik dan kolaborasi kreatif yang memadukan alur funnel komunikasi (Awareness, Engagement, Conversion) dengan estetika visual yang bersih. Setiap aset konten disunting agar mudah dipahami audiens sekaligus menjaga identitas merek tetap konsisten.',
    tools: ['Strategi PR Digital', 'Content Planning', 'Photo & Layout Editing'],
    deliverables: ['Dokumen Strategi PR', 'Moodboard Grid Instagram', 'Panduan Tone Visual'],
    accent: 'pink',
  },
];
