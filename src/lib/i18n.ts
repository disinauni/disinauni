export type Lang = 'id' | 'en'

export const dictionary = {
  id: {
    meta: {
      title: 'disinauni — Portal Belajar Coding & Matematika',
      description:
        'Di manapun kita berada, harus selalu belajar agar bisa menikmati proses kehidupan dengan bijak. Portal belajar coding & matematika gratis & interaktif — C++, Python, SQL, Go, Rust, dan Matematika.',
    },
    hero: {
      tagline: 'Di manapun kita berada, harus selalu belajar agar bisa menikmati proses kehidupan dengan bijak.',
      description:
        'Portal belajar coding & matematika gratis & interaktif untuk pelajar Indonesia — tanpa akun, tanpa iklan, langsung bisa dicoba di browser.',
      ctaProjects: 'Lihat 6 Proyek',
      ctaGithub: 'GitHub Organisasi',
    },
    philosophy: {
      title: 'Filosofi',
      intro:
        'Disinauni berasal dari Bahasa Jawa — bentuk pasif dari sinau (belajar), kira-kira berarti "diajari" atau "dibelajarkan".',
      di: { label: 'Dimanapun berada', desc: 'Belajar tidak terikat tempat, kelas, atau alat mahal.' },
      sinau: { label: 'Tetap belajar', desc: 'Proses yang tidak pernah selesai, sekecil apapun langkahnya.' },
      ni: { label: 'Nikmat urip', desc: 'Menikmati proses kehidupan, bukan sekadar mengejar hasil.' },
    },
    projects: {
      title: 'Proyek Kami',
      subtitle:
        'Enam situs belajar, satu arsitektur — kurikulum pemrograman mengikuti idiom asli tiap bahasa, kurikulum matematika mengikuti graf prasyarat konsep, bukan sekadar terjemahan urutan materi.',
      cta: 'Mulai belajar',
    },
    footer: {
      credit: 'Dibuat dengan ❤️ untuk pelajar Indonesia',
    },
  },
  en: {
    meta: {
      title: 'disinauni — Coding & Math Learning Portal',
      description:
        'Wherever we are, we must keep learning to enjoy the process of life wisely. A free, interactive coding & math portal — C++, Python, SQL, Go, Rust, and Mathematics.',
    },
    hero: {
      tagline: 'Wherever we are, we must keep learning to enjoy the process of life wisely.',
      description:
        'A free, interactive coding & math portal for Indonesian learners — no account, no ads, runs straight in your browser.',
      ctaProjects: 'See Our 6 Projects',
      ctaGithub: 'GitHub Organization',
    },
    philosophy: {
      title: 'Philosophy',
      intro:
        'Disinauni comes from Javanese — the passive form of sinau (to learn), roughly meaning "to be taught" or "to be made to learn".',
      di: { label: 'Wherever we are', desc: 'Learning isn’t bound to a place, a classroom, or expensive tools.' },
      sinau: { label: 'Keep learning', desc: 'A process that never ends, no matter how small each step is.' },
      ni: { label: 'Enjoy life', desc: 'Enjoying the process of life, not just chasing outcomes.' },
    },
    projects: {
      title: 'Our Projects',
      subtitle:
        'Six learning sites, one architecture — the programming curricula follow the real idioms of each language, the math curriculum follows a graph of concept prerequisites, never just a translated copy of another one.',
      cta: 'Start learning',
    },
    footer: {
      credit: 'Made with ❤️ for Indonesian learners',
    },
  },
} as const

export function t(lang: Lang) {
  return dictionary[lang]
}
