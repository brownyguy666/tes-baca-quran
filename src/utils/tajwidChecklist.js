// Checklist Evaluasi Tajwid, Makhraj & Kelancaran (Versi Super Detail)
// Berisi definisi lengkap, ciri yang harus diamati, dan contoh uji per kriteria

export const TAJWID_CATEGORIES = [
  {
    id: 'kelancaran',
    name: 'Kelancaran & Adab',
    icon: '🗣️',
    criterion: 'kelancaran',
    items: [
      {
        id: 'kelancaran_tartil',
        text: 'Bacaan Rapi & Tartil 🌟',
        type: 'positive',
        criterion: 'kelancaran',
        scoreRange: [85, 100],
        definisi: 'Membaca dengan tempo sedang, jelas, dan sesuai kaidah — tidak terlalu cepat maupun terlalu lambat.',
        ciri: [
          'Setiap huruf, harakat, dan hukum bacaan dilafalkan sempurna tanpa terburu-buru.',
          'Jeda napas diambil di tempat yang tepat (waqaf), bukan di tengah kata.',
          'Irama stabil dari awal sampai akhir bacaan (tidak melambat/mempercepat tanpa alasan).',
          'Tidak ada pengulangan kata karena ragu-ragu.',
        ],
        contoh: 'Tempo teratur, waqaf sempurna pada tanda waqaf yang tepat.',
      },
      {
        id: 'kelancaran_tergesa',
        text: 'Tergesa-gesa / Kurang Lancar',
        type: 'eval',
        criterion: 'kelancaran',
        scoreRange: [65, 84],
        definisi: 'Tempo terlalu cepat sehingga hak-hak huruf (mad, ghunnah, qalqalah) tidak terpenuhi.',
        ciri: [
          'Mad thabi\'i dibaca kurang dari 2 harakat karena buru-buru.',
          'Ghunnah dan qalqalah "terlewat" atau nyaris tidak terdengar.',
          'Napas terengah di tengah ayat karena tempo tidak terkontrol.',
        ],
        contoh: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ dibaca terburu-buru sehingga hak harakat dan mad terpotong.',
      },
      {
        id: 'kelancaran_terbata',
        text: 'Terbata-bata / Sering Mengulang Kata',
        type: 'eval',
        criterion: 'kelancaran',
        scoreRange: [50, 64],
        definisi: 'Bacaan terputus-putus, murid mengulang huruf/kata karena belum lancar mengenali bacaan.',
        ciri: [
          'Mengulang kata yang sama 2 kali atau lebih dalam satu ayat.',
          'Berhenti di tengah kata untuk "mengeja" huruf.',
          'Ragu-ragu menentukan harakat sebelum melafalkan.',
        ],
        contoh: 'قُلْ أَعُوذُ ... قُلْ أَعُوذُ بِرَبِّ الفَلَقِ (mengulang-ulang kata karena ragu).',
      },
      {
        id: 'kelancaran_pelan',
        text: 'Suara Kurang Jelas / Terlalu Pelan',
        type: 'eval',
        criterion: 'kelancaran',
        scoreRange: [0, 49],
        definisi: 'Volume atau artikulasi tidak cukup jelas untuk dinilai akurat.',
        ciri: [
          'Guru harus meminta murid mengulang karena tidak terdengar.',
          'Akhir kata/huruf sering "digantung" atau tidak tuntas diucapkan.',
          'Artikulasi bibir dan lidah tidak tegas (huruf terdengar "lembek").',
        ],
        contoh: 'Suara lirih atau berbisik sehingga makhraj huruf tidak terdengar jelas oleh penguji.',
      },
    ],
  },
  {
    id: 'makhraj',
    name: 'Makhraj (Tempat Keluar Huruf)',
    icon: '👄',
    criterion: 'makhraj',
    items: [
      {
        id: 'makhraj_sempurna',
        text: 'Makhraj & Sifat Huruf Sangat Baik 🌟',
        type: 'positive',
        criterion: 'makhraj',
        scoreRange: [85, 100],
        definisi: 'Setiap huruf keluar dari tempat artikulasi yang benar, disertai sifat huruf yang tepat (jahr/hams, syiddah/rakhawah, isti\'la/istifal, dll).',
        ciri: [
          'Tidak ada satu pun huruf yang terdengar "tertukar" dengan huruf lain.',
          'Tebal-tipis huruf konsisten sesuai kaidah.',
        ],
        contoh: 'Huruf istimewa seperti ض ,ع ,ح ,ق ,ط terdengar sangat fasih sesuai makhraj aslinya.',
      },
      {
        id: 'makhraj_ain_ha_kha',
        text: 'Makhraj \'Ain (ع) / Ha\' (ح) / Kha\' (خ) Tertukar',
        type: 'eval',
        criterion: 'makhraj',
        scoreRange: [50, 75],
        definisi: 'Ketiga huruf ini keluar dari area tenggorokan (halq) yang berdekatan sehingga sering tertukar.',
        titikKeluar: '\'Ain (ع) dan Ha\' (ح): tengah tenggorokan (wasathul halq) — \'Ain lebih tebal/jahr, Ha\' lebih tipis/hams-lembut. Kha\' (خ): pangkal tenggorokan bagian atas (aqshal halq, dekat dengan Ghain), bersifat hams dan kasar (geseran).',
        ciri: [
          '\'Ain diucapkan seperti Hamzah (ء) yang datar.',
          'Ha\' diucapkan terlalu ke pangkal sehingga mirip Kha\'.',
        ],
        contoh: 'عَلَى vs هَلْ vs خَلَقَ',
      },
      {
        id: 'makhraj_ta_tha_dal_dzal',
        text: 'Makhraj Ta\' (ت) / Tha\' (ط) / Dal (د) / Dzal (ذ) Tertukar',
        type: 'eval',
        criterion: 'makhraj',
        scoreRange: [45, 65],
        definisi: 'Ta\', Tha\', dan Dal keluar dari ujung lidah menyentuh pangkal dua gigi seri atas (nith\'iyyah); Dzal keluar dari ujung lidah menyentuh ujung gigi seri atas (litsawiyyah).',
        ciri: [
          'Tha\' (huruf tebal/isti\'la) diucapkan tipis seperti Ta\'.',
          'Dzal diucapkan seperti Dal karena lidah tidak menyentuh gigi.',
        ],
        contoh: 'تَابَ vs طَابَ vs دَابَّة vs ذَهَبَ',
      },
      {
        id: 'makhraj_sin_syin_tsa',
        text: 'Makhraj Sin (س) / Syin (ش) / Tsa (ث) Tertukar',
        type: 'eval',
        criterion: 'makhraj',
        scoreRange: [55, 75],
        definisi: 'Sin keluar dari ujung lidah dan gigi bawah (asaliyyah); Syin dari tengah lidah menempel langit-langit (syajariyyah); Tsa dari ujung lidah dan ujung gigi seri atas (litsawiyyah).',
        ciri: [
          'Tsa diucapkan seperti Sin (kebiasaan lidah Indonesia).',
          'Syin kurang "melebar" sehingga mirip Sin.',
        ],
        contoh: 'سَمِعَ vs شَهِدَ vs ثَبَتَ',
      },
      {
        id: 'makhraj_qaf_kaf',
        text: 'Makhraj Qaf (ق) / Kaf (ك) Tertukar',
        type: 'eval',
        criterion: 'makhraj',
        scoreRange: [70, 85],
        definisi: 'Qaf keluar dari pangkal lidah menyentuh langit-langit lunak dekat anak tekak (aqshal lisan bagian atas); Kaf dari pangkal lidah sedikit lebih ke depan dari Qaf.',
        ciri: [
          'Qaf diucapkan seperti Kaf (kehilangan sifat jahr dan isti\'la), sehingga kata berubah makna.',
        ],
        contoh: 'قَلْبٌ ("hati") vs كَلْبٌ ("anjing") — perubahan makna sangat fatal.',
      },
      {
        id: 'makhraj_huruf_tebal',
        text: 'Huruf Tebal (Shod/Dhad/Tho/Zho) Kurang Tegas (Tafkhim)',
        type: 'eval',
        criterion: 'makhraj',
        scoreRange: [65, 80],
        definisi: 'Empat huruf isti\'la utama (ص ض ط ظ) harus dibaca tebal/menggelembung di rongga mulut.',
        ciri: [
          'Huruf terdengar tipis/datar, mirip huruf istifal (Sin, Dal, Ta\', Dzal).',
        ],
        contoh: 'صَبَرَ, ضَرَبَ, طَلَبَ, ظَلَمَ (bandingkan dengan sebutan tipisnya)',
      },
      {
        id: 'makhraj_huruf_tipis',
        text: 'Huruf Tipis (Tarqiq) Terbawa Tebal',
        type: 'eval',
        criterion: 'makhraj',
        scoreRange: [76, 89],
        definisi: 'Huruf istifal (selain 7 huruf isti\'la: خص ضغط قظ) ikut terdengar tebal karena kebiasaan/pengaruh dialek.',
        ciri: [
          'Huruf seperti Sin, Ta\', Dal, Lam (selain Lam Jalalah tafkhim) terdengar "berat" padahal seharusnya ringan/tipis.',
        ],
        contoh: 'س, ت, د, ل',
      },
      {
        id: 'makhraj_dhad',
        text: 'Dhad (ض) Tertukar dengan Zho (ظ) / Dal (د)',
        type: 'eval',
        criterion: 'makhraj',
        scoreRange: [40, 60],
        definisi: 'Dhad adalah huruf paling istimewa dalam bahasa Arab, keluar dari sisi lidah menyentuh geraham atas.',
        ciri: [
          'Diucapkan seperti Zho (tertukar tempat keluar, jadi dari ujung lidah).',
          'Atau diucapkan seperti Dal (kehilangan sifat isti\'la dan ithbaq).',
        ],
        contoh: 'ضَالِّينَ (Al-Fatihah) — sering tertukar dengan ظَالِّينَ atau دَالِّينَ',
      },
    ],
  },
  {
    id: 'nun_mati',
    name: 'Hukum Nun Mati & Tanwin',
    icon: '📜',
    criterion: 'tajwid',
    items: [
      {
        id: 'tajwid_idzhar_halqi',
        text: 'Idzhar Halqi Sudah Jelas 🌟',
        type: 'positive',
        criterion: 'tajwid',
        scoreRange: [85, 100],
        definisi: 'Nun mati/tanwin bertemu salah satu dari 6 huruf halq: ء ه ع ح غ خ, dibaca jelas tanpa dengung.',
        ciri: [
          'Nun tetap terdengar jelas (tidak melebur, tidak samar) sebelum masuk ke huruf berikutnya.',
        ],
        contoh: 'مَنْ آمَنَ, مِنْ هَادٍ, مَنْ عَمِلَ',
      },
      {
        id: 'tajwid_idgham_bighunnah',
        text: 'Idgham Bighunnah Belum Didengungkan',
        type: 'eval',
        criterion: 'tajwid',
        scoreRange: [50, 65],
        definisi: 'Nun mati/tanwin bertemu salah satu huruf ي ن م و (yanmu), seharusnya melebur disertai dengung 2 harakat.',
        ciri: [
          'Murid melebur huruf tapi dengungnya hilang/terlalu pendek, sehingga terdengar seperti bilaghunnah.',
        ],
        catatan: 'Kecuali jika nun dan huruf tersebut berada dalam satu kata (دُنْيَا, بُنْيَان, قِنْوَان, صِنْوَان) wajib Idzhar Mutlak.',
        contoh: 'مَنْ يَقُولُ, مِنْ وَلِيٍّ',
      },
      {
        id: 'tajwid_idgham_bilaghunnah',
        text: 'Idgham Bilaghunnah Masih Berdengung',
        type: 'eval',
        criterion: 'tajwid',
        scoreRange: [60, 75],
        definisi: 'Nun mati/tanwin bertemu ل atau ر, seharusnya melebur total tanpa dengung.',
        ciri: [
          'Masih terdengar sisa dengung (kebiasaan dari idgham bighunnah), padahal seharusnya langsung masuk ke lam/ra tanpa jeda dengung.',
        ],
        contoh: 'مِنْ رَبِّهِمْ, غَفُورٌ رَحِيمٌ',
      },
      {
        id: 'tajwid_iqlab',
        text: 'Iqlab Belum Tepat (Mim Kecil Belum Jelas)',
        type: 'eval',
        criterion: 'tajwid',
        scoreRange: [50, 68],
        definisi: 'Nun mati/tanwin bertemu ب, berubah bunyi menjadi mim, dengan bibir tertutup rapat dan didengungkan 2 harakat.',
        ciri: [
          'Bibir tidak menutup sempurna sehingga bunyi mim tidak terbentuk jelas, atau dengung terlalu pendek.',
        ],
        contoh: 'مِنْ بَعْدِ, سَمِيعٌ بَصِيرٌ',
      },
      {
        id: 'tajwid_ikhfa_haqiqi',
        text: 'Ikhfa\' Haqiqi Belum Samar',
        type: 'eval',
        criterion: 'tajwid',
        scoreRange: [55, 75],
        definisi: 'Nun mati/tanwin bertemu 15 huruf ikhfa\', dibaca samar dengan dengung, posisi lidah mendekat ke makhraj huruf setelahnya.',
        ciri: [
          'Nun dibaca terlalu jelas (seperti idzhar) atau justru terlalu lebur (seperti idgham).',
        ],
        contoh: 'مِنْ كُلِّ, مَنْ ذَا, أَنْتُمْ',
      },
    ],
  },
  {
    id: 'mim_mati',
    name: 'Hukum Mim Mati',
    icon: '✨',
    criterion: 'tajwid',
    items: [
      {
        id: 'tajwid_idzhar_syafawi',
        text: 'Idzhar Syafawi Sudah Tepat 🌟',
        type: 'positive',
        criterion: 'tajwid',
        scoreRange: [85, 100],
        definisi: 'Mim mati bertemu huruf selain م dan ب (24 huruf lainnya), dibaca jelas, bibir tidak dirapatkan berlama-lama.',
        ciri: [
          'Terutama saat bertemu wawu (و) dan fa\' (ف) — tetap dibaca idzhar murni tanpa berdengung.',
        ],
        contoh: 'هُمْ فِيهَا, أَمْ وَلَدٌ',
      },
      {
        id: 'tajwid_ikhfa_syafawi',
        text: 'Ikhfa\' Syafawi Kurang Berdengung',
        type: 'eval',
        criterion: 'tajwid',
        scoreRange: [55, 72],
        definisi: 'Mim mati bertemu ب, dibaca samar dengan bibir dikatupkan ringan disertai dengung 2 harakat.',
        ciri: [
          'Dengung terlalu pendek atau bibir malah menutup rapat seperti idgham mitslain.',
        ],
        contoh: 'تَرْمِيهِمْ بِحِجَارَةٍ',
      },
      {
        id: 'tajwid_idgham_mimi',
        text: 'Idgham Mitslain (Mimi) Belum Melebur',
        type: 'eval',
        criterion: 'tajwid',
        scoreRange: [50, 68],
        definisi: 'Mim mati bertemu م, dibaca melebur total menjadi satu mim yang ditahan dan didengungkan.',
        ciri: [
          'Dua mim masih terdengar terpisah (dua ketukan), bukan satu mim yang ditahan dengan dengung.',
        ],
        contoh: 'لَهُمْ مَا يَشَاءُونَ',
      },
    ],
  },
  {
    id: 'ghunnah',
    name: 'Ghunnah',
    icon: '🔔',
    criterion: 'tajwid',
    items: [
      {
        id: 'tajwid_ghunnah_pas',
        text: 'Ghunnah Sudah Pas (2 Harakat) 🌟',
        type: 'positive',
        criterion: 'tajwid',
        scoreRange: [85, 100],
        definisi: 'Dengung dari rongga hidung pada nun/mim bertasydid, idgham bighunnah, iqlab, dan ikhfa ditahan tepat 2 harakat.',
        ciri: [
          'Durasi dengung konsisten di semua tempat munculnya ghunnah sepanjang bacaan.',
        ],
        contoh: 'إِنَّ, ثُمَّ',
      },
      {
        id: 'tajwid_ghunnah_pendek',
        text: 'Ghunnah Kurang Panjang',
        type: 'eval',
        criterion: 'tajwid',
        scoreRange: [60, 79],
        definisi: 'Dengung dihentikan sebelum mencapai 2 harakat.',
        ciri: [
          'Terdengar seperti "sentilan" cepat, bukan tahanan dengung yang penuh.',
        ],
        contoh: 'إِنَّ اللَّهَ atau مِمَّا dibaca cepat tanpa ditahan dengung 2 harakat.',
      },
      {
        id: 'tajwid_ghunnah_berlebih',
        text: 'Ghunnah Berlebihan',
        type: 'eval',
        criterion: 'tajwid',
        scoreRange: [70, 84],
        definisi: 'Dengung ditahan melebihi 2 harakat (dibuat-buat/lebay).',
        ciri: [
          'Durasi dengung jauh melebihi ketukan standar, mengganggu ritme ayat.',
        ],
        contoh: 'إِنَّ اللَّهَ didengungkan terlalu lama (> 3 harakat) sehingga merusak irama tartil.',
      },
    ],
  },
  {
    id: 'qalqalah',
    name: 'Qalqalah',
    icon: '⚡',
    criterion: 'tajwid',
    items: [
      {
        id: 'tajwid_qalqalah_mantap',
        text: 'Qalqalah Sudah Mantap 🌟',
        type: 'positive',
        criterion: 'tajwid',
        scoreRange: [85, 100],
        definisi: '5 huruf qalqalah ب ج د ط ق yang sukun dipantulkan dengan getaran suara yang jelas.',
        ciri: [
          'Pantulan terdengar natural, tidak terlalu keras (dipaksakan) atau terlalu lemah (hilang).',
        ],
        contoh: 'قُلْ هُوَ اللَّهُ أَحَدْ ۝ اللَّهُ الصَّمَدْ ۝ (memantul jernih dan mantap saat waqaf).',
      },
      {
        id: 'tajwid_qalqalah_sughra',
        text: 'Qalqalah Kurang Mantap / Memantul',
        type: 'eval',
        criterion: 'tajwid',
        scoreRange: [60, 75],
        definisi: 'Qalqalah Sughra: huruf qalqalah sukun di tengah kalimat (bukan karena waqaf).',
        ciri: [
          'Pantulan nyaris tidak terdengar, huruf qalqalah dibaca datar seperti huruf biasa.',
        ],
        contoh: 'يَجْعَلُونَ, أَقْبَرَهُ',
      },
      {
        id: 'tajwid_qalqalah_kubra',
        text: 'Qalqalah Kubra (Saat Waqaf) Belum Jelas',
        type: 'eval',
        criterion: 'tajwid',
        scoreRange: [50, 65],
        definisi: 'Huruf qalqalah menjadi sukun karena diwaqafkan di akhir kata — pantulan harus lebih kuat/jelas.',
        ciri: [
          'Murid berhenti tanpa memantulkan huruf terakhir, atau pantulannya sama lemahnya dengan sughra.',
        ],
        contoh: '…الْفَلَقْ, …أَحَدْ (saat diwaqafkan)',
      },
    ],
  },
  {
    id: 'mad',
    name: 'Mad (Panjang-Pendek)',
    icon: '📏',
    criterion: 'tajwid',
    items: [
      {
        id: 'tajwid_mad_thabii_pas',
        text: 'Mad Thabi\'i Sudah Pas (2 Harakat) 🌟',
        type: 'positive',
        criterion: 'tajwid',
        scoreRange: [85, 100],
        definisi: 'Mad asli (alif/ya\'/wawu sukun setelah harakat yang sesuai) dibaca tepat 2 harakat.',
        ciri: [
          'Panjang bacaan konsisten sekitar 2 ketukan di setiap kemunculan mad thabi\'i.',
        ],
        contoh: 'قَالَ, قِيلَ, يَقُولُ',
      },
      {
        id: 'tajwid_mad_thabii_cepat',
        text: 'Mad Thabi\'i Terlalu Cepat (< 2 Harakat)',
        type: 'eval',
        criterion: 'tajwid',
        scoreRange: [50, 65],
        definisi: 'Huruf mad dilafalkan sekilas, kurang dari 2 harakat.',
        ciri: [
          'Terdengar seperti harakat pendek biasa, huruf mad "tertelan".',
        ],
        contoh: 'قَالَ dibaca terburu-buru seperti "qala" (kurang dari 2 harakat).',
      },
      {
        id: 'tajwid_mad_wajib_jaiz',
        text: 'Mad Wajib/Jaiz Kurang Panjang (4-5 Harakat)',
        type: 'eval',
        criterion: 'tajwid',
        scoreRange: [65, 80],
        definisi: 'Mad Wajib Muttasil (satu kata) & Mad Jaiz Munfasil (kata terpisah), wajib 4-5 harakat.',
        ciri: [
          'Panjang mad hanya seperti mad thabi\'i (2 harakat), tidak dibedakan dari mad biasa.',
        ],
        contoh: 'Muttasil: جَاءَ, السَّمَاءِ | Munfasil: يَا أَيُّهَا, إِنَّا أَعْطَيْنَاكَ',
      },
      {
        id: 'tajwid_mad_lazim',
        text: 'Mad Lazim Kurang Panjang (6 Harakat)',
        type: 'eval',
        criterion: 'tajwid',
        scoreRange: [70, 84],
        definisi: 'Huruf mad bertemu sukun asli (bukan karena waqaf), wajib 6 harakat.',
        ciri: [
          'Panjang mad tidak mencapai 6 harakat, sering hanya dibaca 4-5 harakat.',
        ],
        contoh: 'الضَّالِّينَ, الطَّامَّةُ, آلْآنَ, الم, ن',
      },
      {
        id: 'tajwid_mad_iwadh',
        text: 'Mad \'Iwadh di Akhir Ayat Belum Tepat',
        type: 'eval',
        criterion: 'tajwid',
        scoreRange: [60, 75],
        definisi: 'Fathatain di akhir kata saat diwaqafkan dibaca sebagai mad 2 harakat pengganti bunyi tanwin.',
        ciri: [
          'Tanwin fathah tetap dibaca "an" saat waqaf, atau ta\' marbutah malah ikut dipanjangkan.',
        ],
        contoh: '…عَلِيمًا حَكِيمًا (waqaf) → dibaca "...hakiimaa", bukan "...hakiiman"',
      },
      {
        id: 'tajwid_mad_silah',
        text: 'Mad Silah Belum Diperpanjang',
        type: 'eval',
        criterion: 'tajwid',
        scoreRange: [55, 72],
        definisi: 'Ha\' dhamir (ه) berharakat diapit dua huruf berharakat (Silah Qashirah 2 harakat, Thawilah 4-5 harakat).',
        ciri: [
          'Ha\' dhamir dibaca pendek/datar seperti ha\' biasa.',
        ],
        contoh: 'Qashirah: إِنَّهُ كَانَ | Thawilah: مَالَهُ أَخْلَدَهُ',
      },
    ],
  },
  {
    id: 'waqaf',
    name: 'Waqaf & Ibtida\'',
    icon: '🛑',
    criterion: 'tajwid',
    items: [
      {
        id: 'tajwid_waqaf_tepat',
        text: 'Waqaf & Ibtida\' Tepat 🌟',
        type: 'positive',
        criterion: 'tajwid',
        scoreRange: [85, 100],
        definisi: 'Berhenti (waqaf) dan memulai kembali (ibtida\') di tempat yang tidak merusak makna, sesuai tanda waqaf di mushaf.',
        ciri: [
          'Murid mengenali tanda waqaf dan berhenti/melanjutkan sesuai maknanya, napas diambil di titik yang tepat.',
        ],
        contoh: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ (waqaf sempurna pada akhir ayat lalu lanjut ibtida\').',
      },
      {
        id: 'tajwid_waqaf_tengah',
        text: 'Waqaf di Tengah Kata/Kalimat (Memutus Makna)',
        type: 'eval',
        criterion: 'tajwid',
        scoreRange: [50, 65],
        definisi: 'Berhenti di tempat yang mengubah atau memutus makna kalimat.',
        ciri: [
          'Napas habis di tengah kalimat sehingga terpaksa berhenti di tempat yang salah; atau tetap berhenti pada tanda "لا".',
        ],
        contoh: 'إِنَّ اللَّهَ لَا يَسْتَحْيِي (berhenti di tengah makna tanpa menuntaskan kalimat).',
      },
      {
        id: 'tajwid_ibtida_kurang',
        text: 'Ibtida\' (Memulai Bacaan) Kurang Tepat',
        type: 'eval',
        criterion: 'tajwid',
        scoreRange: [60, 75],
        definisi: 'Memulai kembali bacaan dari kata yang membuat makna kalimat tidak utuh atau rancu.',
        ciri: [
          'Murid memulai dari tengah frasa tanpa mundur ke awal frasa yang tepat.',
        ],
        contoh: 'Memulai kembali bacaan setelah napas dari kata yang membuat makna menjadi rancu.',
      },
    ],
  },
  {
    id: 'lam_ra',
    name: 'Lam & Ra\' (Tafkhim/Tarqiq)',
    icon: '💎',
    criterion: 'tajwid',
    items: [
      {
        id: 'tajwid_lam_jalalah_tepat',
        text: 'Lam Jalalah (Lafadz Allah) Tafkhim/Tarqiq Sudah Tepat 🌟',
        type: 'positive',
        criterion: 'tajwid',
        scoreRange: [85, 100],
        definisi: 'Lam pada lafadz Allah dibaca tebal jika didahului fathah/dhommah, dan tipis jika didahului kasrah.',
        ciri: [
          'Ketebalan lam berubah secara konsisten mengikuti harakat sebelumnya.',
        ],
        contoh: 'Tafkhim: قَالَ اللهُ, رَسُولُ اللهِ | Tarqiq: بِاللهِ, لِلّٰهِ',
      },
      {
        id: 'tajwid_lam_jalalah_tertukar',
        text: 'Lam Jalalah Tertukar Tebal-Tipis',
        type: 'eval',
        criterion: 'tajwid',
        scoreRange: [60, 75],
        definisi: 'Kesalahan penerapan kaidah lam jalalah tebal/tipis.',
        ciri: [
          'Ketebalan lam tidak berubah mengikuti konteks harakat sebelumnya.',
        ],
        contoh: 'مِن دُونِ اللَّهِ dibaca tebal (tafkhim) atau إِنَّ اللَّهَ dibaca tipis (tarqiq).',
      },
      {
        id: 'tajwid_ra_tertukar',
        text: 'Ra\' Tafkhim/Tarqiq Tertukar',
        type: 'eval',
        criterion: 'tajwid',
        scoreRange: [65, 80],
        definisi: 'Ra\' tebal (fathah/dhommah/sukun sebelumnya fathah) vs tipis (kasrah/sukun sebelumnya kasrah).',
        ciri: [
          'Ra\' tebal dibaca tipis atau sebaliknya, tidak konsisten dengan harakat/kondisi sukunnya.',
        ],
        contoh: 'Tafkhim: رَبَّنَا, قُرْآن | Tarqiq: رِجَالٌ, مِنْ خَيْرٍ',
      },
    ],
  },
]

// ── Flattened all items for quick lookup ─────────────────────
export const ALL_CHECKLIST_ITEMS = TAJWID_CATEGORIES.flatMap((cat) =>
  cat.items.map((it) => ({ ...it, categoryName: cat.name, categoryIcon: cat.icon }))
)

/**
 * Mendapatkan rekomendasi checklist otomatis berdasarkan skor per kriteria.
 * @param {'makhraj' | 'tajwid' | 'kelancaran'} criterionKey
 * @param {number} score (0-100)
 * @returns {string[]} array of item.text
 */
export function getSuggestionsForScore(criterionKey, score) {
  if (score == null || isNaN(score) || score === '') return []
  const s = parseFloat(score)

  if (criterionKey === 'makhraj') {
    if (s >= 85) {
      return ['Makhraj & Sifat Huruf Sangat Baik 🌟']
    }
    if (s >= 76) {
      return [
        'Huruf Tipis (Tarqiq) Terbawa Tebal',
        'Makhraj Qaf (ق) / Kaf (ك) Tertukar',
      ]
    }
    if (s >= 61) {
      return [
        'Huruf Tebal (Shod/Dhad/Tho/Zho) Kurang Tegas (Tafkhim)',
        'Makhraj Sin (س) / Syin (ش) / Tsa (ث) Tertukar',
        'Makhraj \'Ain (ع) / Ha\' (ح) / Kha\' (خ) Tertukar',
      ]
    }
    if (s >= 50) {
      // Skor 50-60 (misal 60):
      return [
        'Dhad (ض) Tertukar dengan Zho (ظ) / Dal (د)',
        'Makhraj Ta\' (ت) / Tha\' (ط) / Dal (د) / Dzal (ذ) Tertukar',
        'Makhraj \'Ain (ع) / Ha\' (ح) / Kha\' (خ) Tertukar',
      ]
    }
    // Skor < 50
    return [
      'Dhad (ض) Tertukar dengan Zho (ظ) / Dal (د)',
      'Makhraj Ta\' (ت) / Tha\' (ط) / Dal (د) / Dzal (ذ) Tertukar',
      'Makhraj Sin (س) / Syin (ش) / Tsa (ث) Tertukar',
      'Makhraj \'Ain (ع) / Ha\' (ح) / Kha\' (خ) Tertukar',
    ]
  }

  if (criterionKey === 'kelancaran') {
    if (s >= 85) {
      return ['Bacaan Rapi & Tartil 🌟']
    }
    if (s >= 65) {
      return ['Tergesa-gesa / Kurang Lancar']
    }
    if (s >= 50) {
      return ['Terbata-bata / Sering Mengulang Kata']
    }
    return [
      'Terbata-bata / Sering Mengulang Kata',
      'Suara Kurang Jelas / Terlalu Pelan',
    ]
  }

  if (criterionKey === 'tajwid') {
    if (s >= 85) {
      return [
        'Idzhar Halqi Sudah Jelas 🌟',
        'Idzhar Syafawi Sudah Tepat 🌟',
        'Ghunnah Sudah Pas (2 Harakat) 🌟',
        'Qalqalah Sudah Mantap 🌟',
        'Mad Thabi\'i Sudah Pas (2 Harakat) 🌟',
        'Waqaf & Ibtida\' Tepat 🌟',
        'Lam Jalalah (Lafadz Allah) Tafkhim/Tarqiq Sudah Tepat 🌟',
      ]
    }
    if (s >= 76) {
      return [
        'Mad Wajib/Jaiz Kurang Panjang (4-5 Harakat)',
        'Ghunnah Kurang Panjang',
        'Ra\' Tafkhim/Tarqiq Tertukar',
      ]
    }
    if (s >= 61) {
      return [
        'Ikhfa\' Haqiqi Belum Samar',
        'Qalqalah Kurang Mantap / Memantul',
        'Idgham Bilaghunnah Masih Berdengung',
        'Mad Wajib/Jaiz Kurang Panjang (4-5 Harakat)',
      ]
    }
    if (s >= 50) {
      return [
        'Idgham Bighunnah Belum Didengungkan',
        'Iqlab Belum Tepat (Mim Kecil Belum Jelas)',
        'Qalqalah Kubra (Saat Waqaf) Belum Jelas',
        'Mad Thabi\'i Terlalu Cepat (< 2 Harakat)',
        'Waqaf di Tengah Kata/Kalimat (Memutus Makna)',
      ]
    }
    return [
      'Idgham Bighunnah Belum Didengungkan',
      'Ikhfa\' Haqiqi Belum Samar',
      'Mad Thabi\'i Terlalu Cepat (< 2 Harakat)',
      'Qalqalah Kurang Mantap / Memantul',
      'Waqaf di Tengah Kata/Kalimat (Memutus Makna)',
    ]
  }

  return []
}
