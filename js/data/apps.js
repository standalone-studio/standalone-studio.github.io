/**
 * Standalone Studio — App catalog
 * Core Ecosystem: Paperleaf, LeafStudio, LeafPaint.
 */
(function (SS) {
  'use strict';

  SS.apps = [
    {
      id: 'paperleaf',
      name: 'Paperleaf',
      status: 'early-access',
      statusBadge: {
        en: 'Play Store',
        id: 'Play Store'
      },
      icon: 'assets/icons/logo_paperleaf.jpg',
      thumbnail: 'assets/images/Paperleaf_thumbnail.webp',
      screenshots: [
        'assets/screenshots/ss_paperleaf1.webp',
        'assets/screenshots/ss_paperleaf2.webp',
        'assets/screenshots/ss_paperleaf3.webp'
      ],
      symbol: 'menu_book',
      page: 'paperleaf/',
      tagline: {
        en: 'Your digital scrapbook & authentic journal.',
        id: 'Scrapbook & jurnal digital otentik Anda.'
      },
      description: {
        en: 'Write, sketch, and decorate real page-turning books. Natural pencils, pens, paints, and markers, stickers and photos with automatic background removal — all saved automatically.',
        id: 'Menulis, membuat sketsa, dan menghias buku dengan efek balik halaman 3D yang nyata. Pensil, pena, cat, dan spidol natural, stiker dan foto dengan hapus latar otomatis — semuanya tersimpan otomatis.'
      },
      highlights: {
        en: ['3D Page-turning', 'Natural brushes', 'Automatic save'],
        id: ['Buku balik halaman 3D', 'Kuas natural', 'Simpan otomatis']
      }
    },
    {
      id: 'leafstudio',
      name: 'LeafStudio',
      status: 'planned',
      statusBadge: {
        en: 'Target: Nov 2026',
        id: 'Target: Nov 2026'
      },
      icon: 'assets/icons/leafstudio_icon.webp',
      symbol: 'storefront',
      page: 'leafstudio/',
      actionUrl: 'https://tally.so/r/VpL6rj',
      actionLabel: 'Pre-register',
      tagline: {
        en: 'Creator workspace & asset design.',
        id: 'Ruang kerja kreator & desain aset.'
      },
      description: {
        en: 'The creator workspace of the ecosystem. Design custom notebook templates, expressive brushes, graphic stickers, and cover themes, then publish your creations for Paperleaf users.',
        id: 'Ruang kerja kreator terpadu. Rancang template buku, kuas lukis, stiker grafis, hingga tema sampul kustom, lalu terbitkan karya Anda untuk seluruh komunitas Paperleaf.'
      },
      highlights: {
        en: ['For creators', 'Publish assets', 'November 2026'],
        id: ['Untuk kreator', 'Terbitkan aset', 'November 2026']
      }
    },
    {
      id: 'leafpaint',
      name: 'LeafPaint',
      status: 'development',
      statusBadge: {
        en: 'Target: Jan 2027',
        id: 'Target: Jan 2027'
      },
      icon: 'assets/icons/leaf_paint.png',
      thumbnail: 'assets/images/Leafpaint_thumbnail.webp',
      symbol: 'brush',
      page: 'leafpaint/',
      tagline: {
        en: 'Precision digital painting studio.',
        id: 'Studio seni lukis digital presisi.'
      },
      description: {
        en: 'A full digital painting studio with advanced layers, expressive natural brushes, and a distraction-free canvas — built specifically for illustrators on Android.',
        id: 'Studio lukis digital lengkap dengan sistem layer canggih, kuas ekspresif alami, dan kanvas luas bebas distraksi — dirancang khusus untuk ilustrator dan seniman visual di Android.'
      },
      highlights: {
        en: ['Advanced layers', 'Expressive brushes', 'January 2027'],
        id: ['Sistem layer', 'Kuas ekspresif', 'Januari 2027']
      }
    },
    {
      id: 'leafile',
      name: 'Leafile',
      status: 'early-access',
      statusBadge: {
        en: 'Closed Testing',
        id: 'Pengujian Tertutup'
      },
      icon: 'assets/icons/leafile_icon.webp',
      thumbnail: 'assets/images/screenshot_leafile/thumbnail_leafile.webp',
      symbol: 'description',
      page: 'leafile/',
      actionUrl: 'leafile/#preregister',
      actionLabel: 'Pre-register',
      tagline: {
        en: '3D page-turning document editor & reader.',
        id: 'Pengolah dokumen & pembaca buku 3D.'
      },
      description: {
        en: 'Write reports, papers, and notes in real paper sizes with a 3D page-turning bookshelf. Supports WYSIWYG PDF & DOCX export, smart duplex book printing, live collaboration, and instant reading for PDF, DOCX, TXT, and EPUB.',
        id: 'Tulis laporan, makalah, dan catatan dalam ukuran kertas fisik nyata di rak buku 3D. Mendukung ekspor PDF & DOCX WYSIWYG, cetak buku depan-belakang otomatis, kolaborasi live, serta pembaca instan PDF, DOCX, TXT, dan EPUB.'
      },
      highlights: {
        en: ['WYSIWYG PDF & DOCX', 'Smart Duplex Print', 'PDF & EPUB Reader'],
        id: ['Ekspor PDF & DOCX WYSIWYG', 'Cetak Cerdas Buku', 'Pembaca PDF & EPUB']
      }
    },
    {
      id: 'sketchleaf',
      name: 'Sketchleaf',
      status: 'development',
      statusBadge: {
        en: 'In Development',
        id: 'Dalam Pengembangan'
      },
      icon: 'assets/icons/sketchleaf_icon.webp',
      symbol: 'draw',
      page: 'sketchleaf/',
      tagline: {
        en: 'Tactile acrylic marker sketchbook.',
        id: 'Buku sketsa marker akrilik yang natural.'
      },
      description: {
        en: 'A focused digital sketchbook built around tactile acrylic markers, pencils, and textured sketchbook pages with smooth 3D page-flipping — crafted for daily sketching and visual journaling.',
        id: 'Buku sketsa digital yang dirancang dengan sensasi marker akrilik, pensil, dan tekstur kertas sketsa alami lengkap dengan lipatan halaman 3D yang mulus — pas untuk sketsa harian.'
      },
      highlights: {
        en: ['Acrylic markers', '3D Sketchbook', 'Paperleaf Ecosystem'],
        id: ['Marker akrilik alami', 'Buku sketsa 3D', 'Ekosistem Paperleaf']
      }
    },
    {
      id: 'leafmusic',
      name: 'LeafMusic',
      status: 'development',
      statusBadge: {
        en: 'In Development',
        id: 'Dalam Pengembangan'
      },
      icon: 'assets/icons/leafmusic_icon.webp',
      symbol: 'music_note',
      page: 'leafmusic/',
      tagline: {
        en: 'Clean, distraction-free offline music player.',
        id: 'Pemutar musik lokal yang bersih & elegan.'
      },
      description: {
        en: 'Enjoy your local audio library with an ultra-clean interface, smooth background playback, home-screen widget controls, and zero ads — designed as the calm audio companion of the Paperleaf ecosystem.',
        id: 'Nikmati koleksi musik lokal Anda dengan antarmuka super bersih, pemutaran latar belakang yang mulus, kontrol widget layar utama, dan bebas iklan — teman audio tenang di ekosistem Paperleaf.'
      },
      highlights: {
        en: ['Offline audio', 'Home widget', 'Zero ads'],
        id: ['Musik lokal offline', 'Widget layar utama', 'Bebas iklan']
      }
    }
  ];

  /** Public apps (all 3 core apps). */
  SS.getPublicApps = function () {
    return SS.apps;
  };

  /** Active apps on the home page. */
  SS.getActiveApps = function () {
    return SS.apps;
  };

  /** No roadmap items — studio is strictly focused on 3 core apps. */
  SS.getRoadmapApps = function () {
    return [];
  };

  SS.getApp = function (id) {
    for (var i = 0; i < SS.apps.length; i++) {
      if (SS.apps[i].id === id) return SS.apps[i];
    }
    return null;
  };
})(window.SS);
