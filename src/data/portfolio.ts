export type SkillCategory = 'semua' | 'komunikasi' | 'kreatif';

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

export type ProjectCategory =
  | 'Semua'
  | 'Editing & Konten'
  | 'Scrapbook'
  | 'Volunteer'
  | 'Mural Tembok';

export interface PortfolioProject {
  id: string;
  number: string;
  title: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  year: string;
  role: string;
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  secondaryImage?: string;
  secondaryImageAlt?: string;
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
    'Halo! Saya mahasiswa Humas dan Komunikasi Digital di Universitas Negeri Jakarta (UNJ). Saya suka editing konten, bikin scrapbook, ikut kegiatan volunteer, dan melukis mural tembok <3',
  heroPhotoUrl: '/assets/aistudio/IMG_5091_54d3a34a.jpeg',
  heroPhotoAlt: 'Foto profil Sahla Aulia tersenyum dengan bando mutiara',
  gardenPhotoUrl: '/assets/aistudio/a34ae424-b992-4b49-b565-afb940b36b3f_68bcb2f4.jpeg',
  gardenPhotoAlt: 'Sahla Aulia duduk di taman rumput hijau',
  aboutPhotoUrl: '/assets/aistudio/IMG_4939_e7cc41d4.jpeg',
  aboutPhotoAlt: 'Potret wajah Sahla Aulia',
  volunteerBadgeUrl: '/assets/aistudio/F4F66880-9B99-4752-9919-11F65DC3EC8C_b994f4a8.jpeg',
  volunteerBadgeAlt: 'Kartu identitas Community Member pameran Saling Sangga di Taman Stasiun Manggarai',
  email: 'sagamap15@gmail.com',
  instagramHandle: '@shlaauliaa',
  instagramUrl: 'https://www.instagram.com/shlaauliaa/',
  linkedinLabel: 'Sahla Aulia — LinkedIn',
  linkedinUrl: 'https://www.linkedin.com/in/sahla-aulia/',
};

export const SKILLS: SkillItem[] = [
  {
    id: 'editing',
    number: '01',
    title: 'Editing & Content Creation',
    category: 'kreatif',
    categoryLabel: 'Kreatif & Konten',
    description:
      'Saya suka mengedit video pendek, foto, dan merapikan tampilan feed media sosial supaya enak dilihat dan pesannya gampang sampai ke audiens.',
    highlights: ['Video Pendek', 'Editing Foto', 'Content Creation'],
    accent: 'pink',
  },
  {
    id: 'scrapbook',
    number: '02',
    title: 'Membuat Scrapbook',
    category: 'kreatif',
    categoryLabel: 'Kreatif & Kerajinan',
    description:
      'Saya senang menyusun scrapbook dengan guntingan kertas bermotif, foto cetak, stiker, dan tulisan tangan untuk menyimpan momen berharga bareng teman.',
    highlights: ['Kolase Kertas', 'Desain Halaman', 'Menggambar'],
    accent: 'green',
  },
  {
    id: 'volunteer',
    number: '03',
    title: 'Kegiatan Volunteer',
    category: 'komunikasi',
    categoryLabel: 'Sosial & Komunitas',
    description:
      'Saya aktif ikut kegiatan volunteer—mulai dari mendampingi adik-adik belajar dan bermain sampai membantu acara komunitas di ruang publik.',
    highlights: ['Pendampingan Anak', 'Komunitas', 'Kerja Tim'],
    accent: 'pink',
  },
  {
    id: 'mural',
    number: '04',
    title: 'Mural Tembok',
    category: 'kreatif',
    categoryLabel: 'Seni & Ruang Publik',
    description:
      'Melukis langsung di dinding bersama tim adalah salah satu kegiatan favorit saya karena seru melihat tembok polos berubah jadi lebih hidup dan berwarna.',
    highlights: ['Melukis Dinding', 'Pemilihan Warna', 'Kolaborasi Tim'],
    accent: 'green',
  },
  {
    id: 'public-relations',
    number: '05',
    title: 'Public Relations',
    category: 'komunikasi',
    categoryLabel: 'Komunikasi & Humas',
    description:
      'Sebagai mahasiswa Humas dan Komunikasi Digital UNJ, saya belajar menulis siaran pers, membangun hubungan baik dengan audiens, dan menjaga citra kegiatan.',
    highlights: ['Siaran Pers', 'Relasi Publik', 'Komunikasi Acara'],
    accent: 'green',
  },
  {
    id: 'social-media',
    number: '06',
    title: 'Social Media Management',
    category: 'komunikasi',
    categoryLabel: 'Komunikasi & Digital',
    description:
      'Terbiasa menyusun jadwal unggahan, menulis caption yang ramah, serta memantau interaksi akun kampanye agar tetap aktif dan konsisten.',
    highlights: ['Jadwal Konten', 'Copywriting', 'Fotografi'],
    accent: 'pink',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'editing-wearloop',
    number: '01',
    title: 'Editing & Konten TikTok @wearloop5',
    category: 'Editing & Konten',
    year: '2026',
    role: 'Content Creator & Video Editor',
    image: '/assets/aistudio/IMG_6839_b3c9aa04.png',
    imageAlt: 'Tampilan akun TikTok WearLoop dengan tiga konten video bertema rewear restyle repeat',
    imageFit: 'contain',
    summary:
      'Mengedit video pendek dan mengelola tampilan konten kampanye WearLoop bertema pakai ulang outfit agar tampil percaya diri.',
    story:
      'Di proyek ini saya mengerjakan konsep visual, pengambilan gambar, sampai proses editing video supaya terasa ringan dan akrab untuk anak muda. Setiap sampul video disusun seragam dengan bingkai polaroid agar halaman akunnya rapi saat dibuka <3',
    tools: ['CapCut / Video Editing', 'Layout Sampul Feed', 'Copywriting'],
    deliverables: ['3 Video Kampanye WearLoop', 'Konsep Visual Konsisten', 'Pengelolaan Akun @wearloop5'],
    accent: 'pink',
  },
  {
    id: 'scrapbook-lamo',
    number: '02',
    title: 'Scrapbook & Bingkai Kenangan — LAMO Diary',
    category: 'Scrapbook',
    year: '2025',
    role: 'Pembuat Scrapbook & Ilustrasi',
    image: '/assets/aistudio/83DF9081-5D68-41F4-B439-5AD0487E01F0_69319d55.jpeg',
    imageAlt: 'Buku scrapbook LAMO diary lengkap dengan kolase huruf, photostrip, gambar tangan, dan bingkai foto persahabatan',
    imageFit: 'cover',
    summary:
      'Kumpulan halaman scrapbook buatan tangan berisi foto photobooth, surat kecil, gambar hati, dan potongan huruf warna-warni.',
    story:
      'Buat saya, bikin scrapbook adalah cara paling hangat untuk menyimpan cerita bareng sahabat. Mulai dari menggunting huruf satu per satu, menggambar stiker kecil, menempel foto, sampai menulis catatan di kertas hitam agar setiap halaman terasa personal ♡',
    tools: ['Kertas Craft & Motif', 'Spidol & Pena Gel', 'Foto Cetak & Guntingan'],
    deliverables: ['Buku Scrapbook LAMO Diary', 'Bingkai Foto Persahabatan', 'Ilustrasi Stiker Buatan Tangan'],
    accent: 'green',
  },
  {
    id: 'volunteer-komunitas',
    number: '03',
    title: 'Kegiatan Volunteer Anak & Komunitas Ruang Publik',
    category: 'Volunteer',
    year: '2026',
    role: 'Volunteer & Community Member',
    image: '/assets/aistudio/IMG_3233_f69339fb.jpeg',
    imageAlt: 'Sahla dan tim volunteer berfoto ceria bersama anak-anak memegang hasil kerajinan tangan di depan mural pelangi',
    imageFit: 'cover',
    secondaryImage: '/assets/aistudio/F4F66880-9B99-4752-9919-11F65DC3EC8C_b994f4a8.jpeg',
    secondaryImageAlt: 'Tanda pengenal Community Member pameran instalasi Saling Sangga di Taman Stasiun Manggarai',
    summary:
      'Terlibat langsung dalam kegiatan mendampingi anak-anak berkarya serta berpartisipasi sebagai anggota komunitas di pameran instalasi Saling Sangga.',
    story:
      'Ikut kegiatan volunteer selalu bikin hati senang. Selain menemani adik-adik membuat kerajinan tangan dan bermain bersama di ruang belajar, saya juga ikut aktif sebagai Community Member di pameran instalasi ruang publik Saling Sangga di Taman Stasiun Manggarai <3',
    tools: ['Pendampingan Kreatif', 'Komunikasi Lapangan', 'Koordinasi Komunitas'],
    deliverables: ['Aktivitas Kreatif Bersama Anak', 'Community Member Saling Sangga', 'Dokumentasi Kegiatan'],
    accent: 'pink',
  },
  {
    id: 'mural-tembok',
    number: '04',
    title: 'Kegiatan Melukis Mural Tembok Bersama Tim',
    category: 'Mural Tembok',
    year: '2026',
    role: 'Tim Pelukis Mural',
    image: '/assets/aistudio/IMG_3215_a94ed736.jpeg',
    imageAlt: 'Sahla sedang melukis mural tembok bernuansa daun hijau dan oranye bersama rekan tim',
    imageFit: 'cover',
    summary:
      'Mengerjakan pengecatan mural tembok bernuansa alam hijau dan oranye agar ruang kegiatan menjadi lebih ceria dan nyaman.',
    story:
      'Di proyek mural tembok ini saya ikut bagian dari sketsa awal sampai mengecat detail dedaunan dan warna-warna cerah di dinding. Walaupun belepotan cat, bekerja bareng tim bikin suasananya tetap seru, tenang, dan hasilnya memuaskan!',
    tools: ['Cat Tembok', 'Kuas Berbagai Ukuran', 'Sketsa Dinding'],
    deliverables: ['Lukisan Mural Dinding Ruang Belajar', 'Pewarnaan Detail Flora', 'Kolaborasi Tim Mural'],
    accent: 'green',
  },
];
