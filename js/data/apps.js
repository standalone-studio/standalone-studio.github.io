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
      actionUrl: 'https://groups.google.com/g/paperleaf-world',
      actionLabel: 'Download',
      actionIcon: 'download',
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
      actionUrl: 'https://groups.google.com/g/paperleaf-world',
      actionLabel: 'Download',
      actionIcon: 'download',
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
      id: 'leafinite',
      name: 'Leafinite Canvas',
      status: 'early-access',
      statusBadge: {
        en: 'Closed Testing',
        id: 'Pengujian Tertutup'
      },
      icon: 'assets/icons/leafinite_icon.webp',
      thumbnail: 'assets/images/leafinite_thumbnail.webp',
      symbol: 'all_inclusive',
      page: 'leafinite/',
      actionUrl: 'https://groups.google.com/g/paperleaf-world',
      actionLabel: 'Download',
      actionIcon: 'download',
      tagline: {
        en: 'Unlimited zoom-in & zoom-out infinite vector canvas.',
        id: 'Kanvas vektor tak terbatas dengan zoom tanpa batas.'
      },
      description: {
        en: 'Sketch, diagram, and illustrate across limitless zoom depths. Features Smart Shape hold-to-snap, Color Studio & Color Drop, Layers & Layer Groups, Waypoint MP4 Zoom Tours, portable .lfc files, and Paperleaf SSO / Google login.',
        id: 'Menggambar, membuat diagram, dan ilustrasi di kedalaman zoom tanpa batas. Dilengkapi Smart Shape tahan ujung, Color Studio & Color Drop, Layer & Layer Group, Video Zoom MP4, file portabel .lfc, serta login Akun Paperleaf & Google.'
      },
      highlights: {
        en: ['Infinite Zoom', 'Smart Shape & Color Drop', 'MP4 Tour & .lfc'],
        id: ['Infinite Zoom', 'Smart Shape & Color Drop', 'Video MP4 & .lfc']
      }
    },
    {
      id: 'leaf3d',
      name: 'Leaf 3D',
      status: 'early-access',
      statusBadge: {
        en: 'Version 1.0',
        id: 'Versi 1.0'
      },
      icon: 'assets/icons/leaf3d_icon.webp',
      symbol: 'view_in_ar',
      page: 'leaf3d/',
      tagline: {
        en: 'Native 3D sketching & spatial illustration studio.',
        id: 'Studio sketsa & ilustrasi 3D langsung di ruang tiga dimensi.'
      },
      description: {
        en: 'Sketch directly in 3D space on Android with interactive 3D Guides (Draw, Bend, Loft, Primitives), Color & Brush Studio, Stylus Palm Rejection, Quick Radial Palette, GLB/OBJ/PNG/MP4 export, AR preview, and Paperleaf SSO / Google login.',
        id: 'Gambar langsung di ruang 3D Android dengan 3D Guide interaktif (Draw, Bend, Loft, Primitives), Studio Kuas & Warna, Stylus Palm Rejection, Quick Radial Palette, ekspor GLB/OBJ/PNG/MP4, pratinjau AR, serta login Akun Paperleaf & Google.'
      },
      highlights: {
        en: ['3D Guides & Loft', 'GLB/OBJ & AR', 'Paperleaf SSO & Google'],
        id: ['3D Guide & Loft', 'Ekspor GLB/OBJ & AR', 'Login Paperleaf & Google']
      }
    },
    {
      id: 'leafmusic',
      name: 'LeafMusic',
      status: 'early-access',
      statusBadge: {
        en: 'Closed Testing',
        id: 'Pengujian Tertutup'
      },
      icon: 'assets/images/screenshoot_leafmusic/leafmusic_logo.webp',
      thumbnail: 'assets/images/screenshoot_leafmusic/thumbnail_leafmusic.webp',
      symbol: 'music_note',
      page: 'leafmusic/',
      actionUrl: 'https://groups.google.com/g/paperleaf-world',
      actionLabel: 'Download',
      actionIcon: 'download',
      tagline: {
        en: 'Ad-free music & video player with synced lyrics, equalizer, podcasts & widgets.',
        id: 'Pemutar musik, video, lirik sinkron, equalizer & podcast tanpa iklan.'
      },
      description: {
        en: 'Play offline & online music, full-featured local & streaming videos with subtitles and PiP, real-time FFT spectrum visualizers, multi-band Equalizer, synced LRC lyrics & MP4 lyric video recorder, RSS podcasts, Private Vault, and 4 adaptive home-screen widgets — 100% ad-free.',
        id: 'Putar musik offline & online, video lokal & streaming lengkap dengan subtitle dan PiP, visualizer spektrum FFT real-time, Equalizer multi-band, lirik sinkron LRC & rekam video lirik MP4, podcast RSS, Brankas Pribadi, serta 4 widget layar utama — 100% tanpa iklan.'
      },
      highlights: {
        en: ['Music & Video Player', 'Synced Lyrics & EQ', 'Podcasts & 4 Widgets'],
        id: ['Musik & Video Lengkap', 'Lirik Sinkron & EQ', 'Podcast & 4 Widget']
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
