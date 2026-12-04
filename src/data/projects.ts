import type { Lang } from '@/lib/i18n'

export type ProjectGroup = 'coding' | 'math'

export interface Project {
  slug: string
  name: string
  group: ProjectGroup
  /** Label kecil di bawah nama: bahasa pemrograman, atau topik matematika yang sudah tersedia. */
  language: string | Record<Lang, string>
  description: Record<Lang, string>
  url: string
  repoUrl: string
  iconSrc: string
  accentColor: string
}

// Sumber tunggal daftar proyek keluarga belajar-* — dipakai di landing page,
// dan siap dipakai ulang nanti kalau ada halaman lain (mis. /academy, /dashboard)
// yang perlu menampilkan/mengiterasi proyek yang sama.
export const projects: Project[] = [
  {
    slug: 'belajar-cpp',
    name: 'Belajar C++',
    group: 'coding',
    language: 'C++',
    description: {
      id: 'Dasar pemrograman & sistem lewat C++ modern, tanpa Turbo C++ jadul.',
      en: 'Programming & systems fundamentals with modern C++ — no old-school Turbo C++.',
    },
    url: 'https://belajar-cpp.disinauni.my.id',
    repoUrl: 'https://github.com/disinauni/belajar-cpp',
    iconSrc: '/icons/belajar-cpp.svg',
    accentColor: '#1E3A9E',
  },
  {
    slug: 'belajar-python',
    name: 'Belajar Python',
    group: 'coding',
    language: 'Python',
    description: {
      id: 'Bahasa paling ramah pemula, dari sintaks dasar sampai OOP.',
      en: 'The most beginner-friendly language, from basic syntax to OOP.',
    },
    url: 'https://belajar-python.disinauni.my.id',
    repoUrl: 'https://github.com/disinauni/belajar-python',
    iconSrc: '/icons/belajar-python.svg',
    accentColor: '#1F4E8C',
  },
  {
    slug: 'belajar-sql',
    name: 'Belajar SQL',
    group: 'coding',
    language: 'SQL',
    description: {
      id: 'Query database dari nol, 100% jalan di browser lewat SQLite/WASM.',
      en: 'Database queries from scratch, running 100% in-browser via SQLite/WASM.',
    },
    url: 'https://belajar-sql.disinauni.my.id',
    repoUrl: 'https://github.com/disinauni/belajar-sql',
    iconSrc: '/icons/belajar-sql.svg',
    accentColor: '#1D4ED8',
  },
  {
    slug: 'belajar-golang',
    name: 'Belajar Golang',
    group: 'coding',
    language: 'Go',
    description: {
      id: 'Bahasa di balik Docker & Kubernetes — goroutine, channel, dan lainnya.',
      en: 'The language behind Docker & Kubernetes — goroutines, channels, and more.',
    },
    url: 'https://belajar-golang.disinauni.my.id',
    repoUrl: 'https://github.com/disinauni/belajar-golang',
    iconSrc: '/icons/belajar-golang.svg',
    accentColor: '#0891B2',
  },
  {
    slug: 'belajar-rust',
    name: 'Belajar Rust',
    group: 'coding',
    language: 'Rust',
    description: {
      id: 'Ownership, borrowing, dan keamanan memori tanpa garbage collector.',
      en: 'Ownership, borrowing, and memory safety without a garbage collector.',
    },
    url: 'https://belajar-rust.disinauni.my.id',
    repoUrl: 'https://github.com/disinauni/belajar-rust',
    iconSrc: '/icons/belajar-rust.svg',
    accentColor: '#B8391C',
  },
  {
    slug: 'belajar-matematika',
    name: 'Belajar Matematika',
    group: 'math',
    language: { id: 'Kombinatorika', en: 'Combinatorics' },
    description: {
      id: 'Mencacah dari nol prasyarat lewat peraga interaktif, terbuka tanpa syarat usia.',
      en: 'Counting from zero prerequisites through interactive models, open to every age.',
    },
    url: 'https://belajar-matematika.disinauni.my.id',
    repoUrl: 'https://github.com/disinauni/belajar-matematika',
    iconSrc: '/icons/belajar-matematika.svg',
    accentColor: '#6D28D9',
  },
]
