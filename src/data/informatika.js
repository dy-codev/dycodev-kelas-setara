import { markRaw, defineAsyncComponent } from 'vue'

export const informatikaSyllabusData = [
  {
    id: 1,
    title: 'Sprint 1: Teknologi Informasi dan Komunikasi',
    isOpen: false,
    lessons: [
      {
        id: 101,
        title: 'Aplikasi Media Komunikasi',
        type: 'theory',
        duration: '2 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        // markdownUrl: '/materi/informatika/aplikasi-media-komunikasi.md',
        component: markRaw(defineAsyncComponent(() => import('../materi/informatika/aplikasi-media-komunikasi.md'))),
        content: null
      },
      {
        id: 102,
        title: 'Mini Project: Webinar',
        type: 'practice',
        duration: '1 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: 'Panduan Mini Project: Webinar', url: 'https://docs.google.com/document/d/e/2PACX-1vSoHrA4xSs5-helhfShTDynr9PZpPV-SorsZKHWHIZWKPlTSkH3SXjkVGKAcLpbYg/pub', type: 'Docs' },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        practiceUrl: null,
        markdownUrl: null,
        content: `
        <p>Pada tugas kali ini, kalian tidak hanya belajar materi secara teori, tetapi akan langsung berperan sebagai penyelenggara Webinar / Pertemuan Daring.</p>
        <ol>
          <li>Jumlah anggota 6 orang per kelompok.</li>
          <li>Pilih tools yang ingin anda gunakan sesuai kemampuan masing-masing kelompok.</li>
          <li>Setiap orang akan memiliki peran dan tanggung jawab yang spesifik.</li>
          <li>Detail dan output yang diharapkan dari mini project ini dapat dilihat pada Tab Media & Referensi</li>
        </ol>
        <p>Setelah mini project ini, diskusikan: aplikasi mana yang terasa paling efisien untuk tiap kebutuhan, dan kendala apa yang muncul saat mengelola beberapa aplikasi sekaligus?</p>
        `
      },
      {
        id: 103,
        title: 'Mesin Pencari Informasi Digital',
        type: 'theory',
        duration: '2 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        // markdownUrl: '/materi/informatika/mesin-pencari-informasi-digital.md',
        component: markRaw(defineAsyncComponent(() => import('../materi/informatika/mesin-pencari-informasi-digital.md'))),
        content: null
      },
      {
        id: 104,
        title: 'Quiz',
        type: 'practice',
        duration: '1 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        markdownUrl: '/materi/informatika/quiz.md',
        content: null
      },
      {
        id: 105,
        title: 'Fitur Lanjutan Aplikasi Perkantoran',
        type: 'theory',
        duration: '2 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        // markdownUrl: '/materi/informatika/fitur-lanjutan-aplikasi-perkantoran.md',
        component: markRaw(defineAsyncComponent(() => import('../materi/informatika/fitur-lanjutan-aplikasi-perkantoran.md'))),
        content: null
      },
      {
        id: 106,
        title: 'Quiz',
        type: 'practice',
        duration: '1 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        markdownUrl: '/materi/informatika/quiz.md',
        content: `
        Cobalah berkolaborasi dengan teman untuk latihan berikut:<br>
        <ol>
          <li>Buka Ms. Word dan buat naskah utamanya.</li>
          <li>Buka Ms. Excel, buat sumber data dengan memasukkan data-data yang diperlukan.</li>
          <li>Buatlah sebuah *envelope* (amplop) untuk surat undangan wali murid menggunakan fitur **Mailings**.</li>
        </ol>
        `
      },
      {
        id: 107,
        title: 'Integrasi Aplikasi Office',
        type: 'theory',
        duration: '1 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        // markdownUrl: '/materi/informatika/integrasi-aplikasi-office.md',
        component: markRaw(defineAsyncComponent(() => import('../materi/informatika/integrasi-aplikasi-office.md'))),
        content: null
      },
      {
        id: 108,
        title: 'Quiz',
        type: 'practice',
        duration: '1 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        markdownUrl: '/materi/informatika/quiz.md',
        content: `
        Berkolaborasilah dengan teman untuk membuat sebuah grafik terintegrasi di Ms. PowerPoint (menggunakan langkah pada bagian 2 dan 3), lalu modifikasi tampilannya agar lebih menarik dan mudah dibaca.
        `
      },
      {
        id: 109,
        title: 'Mini Project: Webinar',
        type: 'challenge',
        duration: '1 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        markdownUrl: '/materi/informatika/mini-project-webinar.md',
        content: null
      }
    ]
  },
  {
    id: 2,
    title: 'Sprint 2: Sistem Komputer',
    isOpen: false,
    lessons: [
      {
        id: 201,
        title: 'Perangkat Keras Komputer',
        type: 'theory',
        duration: '2 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: 'https://www.youtube.com/watch?v=gxmTFXfrMzk',
        model3dUrl: '/circuit_board_4k/circuit_board_4k.gltf',
        // markdownUrl: '/materi/informatika/perangkat-keras-komputer.md',
        component: markRaw(defineAsyncComponent(() => import('../materi/informatika/perangkat-keras-komputer.md'))),
        content: `<h3>Apa itu Variable</h3>`,
      },
      {
        id: 202,
        title: 'Quiz: Mengenal Perangkat Keras',
        type: 'practice',
        duration: '1 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        practiceUrl: '/kuis/informatika/kuis-hardware.html',
        markdownUrl: '/materi/informatika/quiz-mengenal-perangkat-keras.md',
        content: `
            <h3>Uji Pemahaman Hardware</h3>
            <p>Silakan kerjakan kuis interaktif di bawah ini untuk menguji pemahamanmu mengenai komponen perangkat keras komputer.</p>
            `
      },
      {
        id: 203,
        title: 'Perangkat Lunak Komputer',
        type: 'theory',
        duration: '2 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: 'Informatika Untuk Kelas X SMK/MAK (Kusmadi)', url: 'https://drive.google.com/file/d/1_wUwkpwcbPalSU7LFH3sVR_8Ck1dLKE4/preview', type: 'pdf' },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        // markdownUrl: '/materi/informatika/perangkat-lunak-komputer.md',
        component: markRaw(defineAsyncComponent(() => import('../materi/informatika/perangkat-lunak-komputer.md'))),
        content: null
      },
      {
        id: 204,
        title: 'Quiz: Mengenal Perangkat Lunak Komputer',
        type: 'practice',
        duration: '2.5 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        practiceUrl: '/kuis/informatika/kuis-software.html',
        markdownUrl: '/materi/informatika/hands-on-instalasi-os.md',
        content: `
          <h3>Uji Pemahaman Software</h3>
          <p>Setelah kalian membaca materi perangkat lunak komputer, silakan kerjakan kuis interaktif di bawah ini untuk menguji pemahamanmu mengenai perangkat lunak komputer.</p>
          `
      },
      {
        id: 205,
        title: 'Pengguna',
        type: 'theory',
        duration: '2 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        // markdownUrl: '/materi/informatika/pengguna.md',
        // component: markRaw(defineAsyncComponent(() => import('../materi/informatika/pengguna.md'))),
        content: null
      },
      {
        id: 206,
        title: 'Quiz',
        type: 'practice',
        duration: '0.5 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        markdownUrl: '/materi/informatika/quiz.md',
        content: null
      },
      {
        id: 207,
        title: 'Mekanisme Kinerja Internal Pada Komputer',
        type: 'theory',
        duration: '1 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        // markdownUrl: '/materi/informatika/mekanisme-kinerja-internal-pada-komputer.md',
        // component: markRaw(defineAsyncComponent(() => import('../materi/informatika/mekanisme-kinerja-internal-pada-komputer.md'))),
        content: null
      },
      {
        id: 208,
        title: 'Quiz',
        type: 'practice',
        duration: '0.5 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        markdownUrl: '/materi/informatika/quiz.md',
        content: null
      },
      {
        id: 209,
        title: 'Interaksi Antara Komputer dan Pengguna',
        type: 'theory',
        duration: '1 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        // markdownUrl: '/materi/informatika/interaksi-antara-komputer-dan-pengguna.md',
        // component: markRaw(defineAsyncComponent(() => import('../materi/informatika/interaksi-antara-komputer-dan-pengguna.md'))),
        content: null
      },
      {
        id: 210,
        title: 'Quiz',
        type: 'practice',
        duration: '0.5 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        markdownUrl: '/materi/informatika/quiz.md',
        content: null
      },
      {
        id: 211,
        title: 'Mini Challenge: Quiz',
        type: 'challenge',
        duration: '1 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        markdownUrl: '/materi/informatika/mini-challenge-quiz.md',
        content: null
      }
    ]
  },
  {
    id: 3,
    title: 'Sprint 3: Jaringan Komputer dan Internet',
    isOpen: false,
    lessons: [
      {
        id: 301,
        title: 'Mengenal Jaringan',
        type: 'theory',
        duration: '2 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        sketchfabUrl: 'https://sketchfab.com/models/4b3b6385661d4837b251f429cd9e0dc3/embed?preload=1',
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        // markdownUrl: '/materi/informatika/pengantar-jaringan-komputer.md',
        component: markRaw(defineAsyncComponent(() => import('../materi/informatika/mengenal-jaringan.md'))),
        content: null
      },
      {
        id: 302,
        title: 'Quiz: Mengenal Jaringan',
        type: 'practice',
        duration: '0.5 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        practiceUrl: '/kuis/informatika/kuis-jaringan.html',
        markdownUrl: '/materi/informatika/quiz.md',
        content: null
      },
      {
        id: 303,
        title: 'Hands-On: Mengkonfigurasi Jaringan Lokal (Kabel & Nirkabel)',
        type: 'practice',
        duration: '2 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        practiceUrl: null,
        model3dUrl: '/lan-card.glb',
        markdownUrl: null,
        component: markRaw(defineAsyncComponent(() => import('../materi/informatika/handson-mengkonfigurasi-jaringan-lokal.md'))), 
        content: null
      },
    ]
  },
  {
        id: 11,
        title: 'STS: Ganjil 2026/2027',
        isOpen: false,
        lessons: [
            { 
                id: 111, 
                title: 'Kisi-Kisi Soal', 
                type: 'theory', 
                duration: '0 JP', 
                isCompleted: false,
                pdfUrl: 'https://drive.google.com/file/d/1mKjrIWrdn1QFzuUQSc3eL_YPg-2KXAu_/preview', 
                slideUrl: null, 
                videoUrl: null, 
                content: null 
            },
        ]
    },
  {
    id: 4,
    title: 'Sprint 4: Analisis Data',
    isOpen: false,
    lessons: [
      {
        id: 401,
        title: 'Pengantar Analisis Data',
        type: 'theory',
        duration: '2 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        // markdownUrl: '/materi/informatika/pengantar-analisis-data.md',
        // component: markRaw(defineAsyncComponent(() => import('../materi/informatika/pengantar-analisis-data.md'))),
        content: null
      }
    ]
  },
  {
    id: 5,
    title: 'Sprint 5: Dampak Sosial Informatika',
    isOpen: false,
    lessons: [
      {
        id: 501,
        title: 'Sejarah Teknologi Informasi',
        type: 'theory',
        duration: '2 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: 'https://www.youtube.com/watch?v=v5skA_fUrQ4',
        // markdownUrl: '/materi/informatika/pengantar-dampak-sosial-informatika.md',
        component: markRaw(defineAsyncComponent(() => import('../materi/informatika/sejarah-teknologi-informasi.md'))),
        content: null
      },
      {
        id: 502,
        title: 'Quiz: Dampak Sosial Informatika',
        type: 'practice',
        duration: '1 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        practiceUrl: '/kuis/informatika/kuis-dsi.html',
        markdownUrl: '/materi/informatika/quiz-mengenal-perangkat-keras.md',
        content: `
            <h3>Uji Pemahaman Dampak Sosial Informatika</h3>
            <p>Silakan kerjakan kuis interaktif di bawah ini untuk menguji pemahamanmu mengenai Dampak Sosial Informatika.</p>
            `
      },
      {
        id: 503,
        title: 'Hak Kekayaan Intelektual',
        type: 'theory',
        duration: '2 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: 'https://www.youtube.com/watch?v=v5skA_fUrQ4',
        // markdownUrl: '/materi/informatika/pengantar-dampak-sosial-informatika.md',
        component: markRaw(defineAsyncComponent(() => import('../materi/informatika/hak-kekayaan-intelektual.md'))),
        content: null
      },
      {
        id: 504,
        title: 'Quiz: Dampak Sosial Informatika 2',
        type: 'practice',
        duration: '1 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        practiceUrl: '/kuis/informatika/kuis-dsi-2.html',
        markdownUrl: '/materi/informatika/quiz-mengenal-perangkat-keras.md',
        content: `
            <h3>Uji Pemahaman Dampak Sosial Informatika</h3>
            <p>Silakan kerjakan kuis interaktif di bawah ini untuk menguji pemahamanmu mengenai Dampak Sosial Informatika.</p>
            `
      },
      
    ]
  },
  {
    id: 6,
    title: 'Sprint 6: SAS Ganjil',
    isOpen: false,
    lessons: [
      {
        id: 601,
        title: 'Penilaian SAS Ganjil',
        type: 'sumative',
        duration: '2 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: 'https://drive.google.com/file/d/16WMNuJtspWGxse9wjqN01_UPnlM5HEsH/preview',
        slideUrl: null,
        videoUrl: null,
        // markdownUrl: '/materi/informatika/penilaian-sas-ganjil.md',
        // component: markRaw(defineAsyncComponent(() => import('../materi/informatika/penilaian-sas-ganjil.md'))),
        content: null
      }
    ]
  },
  {
    id: 7,
    title: 'Sprint 7: Berpikir Komputasional',
    isOpen: false,
    lessons: [
      {
        id: 701,
        title: 'Pengantar Berpikir Komputasional',
        type: 'theory',
        duration: '2 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        // markdownUrl: '/materi/informatika/pengantar-berpikir-komputasional.md',
        // component: markRaw(defineAsyncComponent(() => import('../materi/informatika/pengantar-berpikir-komputasional.md'))),
        content: null
      }
    ]
  },
  {
    id: 8,
    title: 'Sprint 8: Algoritma & Pemrograman',
    isOpen: false,
    lessons: [
      {
        id: 801,
        title: 'Pengantar Algoritma dan Pemrograman',
        type: 'interactive',
        language: 'python',     // <--- TAMBAH BAHASA
        defaultCode: 'nama = "Siswa SMK"\nprint(f"Halo, {nama}! Selamat belajar pemrograman.")',
        duration: '2 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        // markdownUrl: '/materi/informatika/pengantar-algoritma-dan-pemrograman.md',
        // component: markRaw(defineAsyncComponent(() => import('../materi/informatika/pengantar-algoritma-dan-pemrograman.md'))),
        content: null
      }
    ]
  },
  {
    id: 9,
    title: 'Sprint 9: Praktik Lintas Bidang',
    isOpen: false,
    lessons: [
      {
        id: 901,
        title: 'Pengantar Praktik Lintas Bidang',
        type: 'theory',
        duration: '2 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        // markdownUrl: '/materi/informatika/pengantar-praktik-lintas-bidang.md',
        // component: markRaw(defineAsyncComponent(() => import('../materi/informatika/pengantar-praktik-lintas-bidang.md'))),
        content: null
      }
    ]
  },
  {
    id: 10,
    title: 'Sprint 10: SAS Genap',
    isOpen: false,
    lessons: [
      {
        id: 1001,
        title: 'Penilaian SAS Genap',
        type: 'sumative',
        duration: '2 JP',
        isCompleted: false,
        externalVideoUrl: null,
        externalLinks: [
          { title: null, url: null, type: null },
          { title: null, url: null, type: null }
        ],
        pdfUrl: null,
        slideUrl: null,
        videoUrl: null,
        // markdownUrl: '/materi/informatika/penilaian-sas-genap.md',
        // component: markRaw(defineAsyncComponent(() => import('../materi/informatika/penilaian-sas-genap.md'))),
        content: null
      }
    ]
  }
];