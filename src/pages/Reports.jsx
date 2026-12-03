import { useEffect, useState, useRef } from 'react'
import { supabase } from '../lib/supabase'
import { LEVELS, getLevel } from '../utils/scoring'
import { fetchAllRows, getLocalTodayDate } from '../utils/supabaseHelpers'
import * as XLSX from 'xlsx'

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}
import {
  BarChart3, Filter, Download, FileSpreadsheet, FileText,
  Printer, ChevronDown, Loader2, TrendingUp,
  GraduationCap, Calendar, UserCheck, Sparkles, CheckCircle,
} from 'lucide-react'
import toast from 'react-hot-toast'

// ── Level config ──────────────────────────────────────────
export const LEVEL_META = [
  { key: 'mumtaz',   label: 'Mumtaz (Tartil)',          emoji: '🌟', color: '#d4af37', bg: 'rgba(212,175,55,0.18)' },
  { key: 'mahir',    label: 'Mahir',                    emoji: '✅', color: '#10b981', bg: 'rgba(16,185,129,0.18)' },
  { key: 'menengah', label: 'Menengah',                 emoji: '📈', color: '#f59e0b', bg: 'rgba(245,158,11,0.18)' },
  { key: 'dasar',    label: 'Dasar (Cukup)',            emoji: '📚', color: '#3b82f6', bg: 'rgba(59,130,246,0.18)' },
  { key: 'remidi',   label: 'Remidi (Wajib Mengulang)', emoji: '⚠️', color: '#ef4444', bg: 'rgba(239,68,68,0.18)' },
]

export function matchLevel(recordLevel, metaKey, skorTotal) {
  const score = typeof skorTotal === 'number' ? skorTotal : (parseFloat(skorTotal) || 0)
  // Nilai >= 50 TIDAK PERNAH masuk kategori Remidi
  if (metaKey === 'remidi' && score >= 50) return false

  let effectiveLevel = recordLevel
  if (score >= 50 && (!recordLevel || recordLevel.toLowerCase().includes('remidi'))) {
    effectiveLevel = getLevel(score).label
  } else if (!effectiveLevel && score > 0) {
    effectiveLevel = getLevel(score).label
  }

  if (!effectiveLevel) return false
  const r = effectiveLevel.toLowerCase().trim()
  const m = metaKey.toLowerCase().trim()
  if (m === 'mumtaz') return r.includes('mumtaz')
  if (m === 'mahir') return r.includes('mahir')
  if (m === 'menengah') return r.includes('menengah')
  if (m === 'dasar') return r.includes('dasar')
  if (m === 'remidi') return r.includes('remidi') || r.includes('pemula')
  return r.includes(m)
}

export function getLevelMeta(levelStr, skorTotal) {
  const score = typeof skorTotal === 'number' ? skorTotal : (parseFloat(skorTotal) || 0)
  if (score >= 50 && (!levelStr || levelStr.toLowerCase().includes('remidi'))) {
    const canon = getLevel(score).label
    return LEVEL_META.find((lm) => matchLevel(canon, lm.key, score)) || LEVEL_META[3]
  }
  if (!levelStr) {
    if (score > 0) {
      const canon = getLevel(score).label
      return LEVEL_META.find((lm) => matchLevel(canon, lm.key, score)) || LEVEL_META[4]
    }
    return LEVEL_META[4]
  }
  return LEVEL_META.find((lm) => matchLevel(levelStr, lm.key, score)) || LEVEL_META[4]
}

// ── Bar Chart ─────────────────────────────────────────────
function LevelChart({ dist, total }) {
  const max = Math.max(1, ...Object.values(dist))
  return (
    <div className="space-y-3">
      {LEVEL_META.map((lv) => {
        const count = dist[lv.label] || 0
        const pct   = total ? ((count / total) * 100).toFixed(1) : '0.0'
        const barW  = max ? (count / max) * 100 : 0
        return (
          <div key={lv.label} className="flex items-center gap-3">
            <div className="w-32 flex-shrink-0 flex items-center gap-1.5 text-xs font-semibold"
                 style={{ color: lv.color }}>
              {lv.emoji} {lv.label.split(' ')[0]}
            </div>
            <div className="flex-1 h-8 rounded-xl overflow-hidden"
                 style={{ background: 'rgba(30,41,59,0.8)' }}>
              <div
                className="h-full rounded-xl flex items-center px-3 text-xs font-bold transition-all duration-1000"
                style={{
                  width: `${barW}%`,
                  background: lv.bg,
                  borderRight: `2px solid ${lv.color}`,
                  color: lv.color,
                  minWidth: count > 0 ? '2rem' : 0,
                }}
              >
                {count > 0 ? count : ''}
              </div>
            </div>
            <div className="w-14 text-right text-xs flex-shrink-0"
                 style={{ color: '#64748b' }}>
              {pct}%
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ── Native Excel Export (.xlsx) via SheetJS ─────────────────
function exportExcel(rows, kelas) {
  try {
    const wb = XLSX.utils.book_new()
    const today = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
    const avgScore = rows.length
      ? (rows.reduce((s, t) => s + (Number(t.skor_total) || 0), 0) / rows.length).toFixed(1)
      : '0'
    const tuntasCount = rows.filter((r) => (Number(r.skor_total) || 0) >= 50).length
    const remidiCount = rows.length - tuntasCount
    const guruPenguji = rows[0]?.guru_penguji || 'AJI BAGUS KHOIRI, S.Pd.'

    // Build worksheet data with official school Kop and 3-column signature block
    const wsData = [
      ['PEMERINTAH KABUPATEN BANYUWANGI - DINAS PENDIDIKAN'],
      ['SMP NEGERI 2 GLAGAH'],
      ['LEMBAR REKAPITULASI RESMI HASIL ASESMEN KEMAMPUAN BACA AL-QUR\'AN (TILAWAH)'],
      [`Tahun Ajaran: ${new Date().getFullYear()}/${new Date().getFullYear() + 1} | Kelas: ${kelas ? `Kelas ${kelas}` : 'Semua Kelas'} | Tanggal Cetak: ${today}`],
      [], // blank line
      [
        'No',
        'NISN',
        'Nama Peserta Didik',
        'Kelas',
        'Tanggal Tes',
        'Surat / Ayat yang Dibaca',
        'Skor Makhraj (35%)',
        'Skor Tajwid (40%)',
        'Skor Kelancaran (25%)',
        'Total Nilai (100%)',
        'Predikat Level',
        'Status Ketuntasan',
        'Guru Penguji',
        'Catatan / Evaluasi',
      ],
      ...rows.map((t, i) => {
        const effLevel = (Number(t.skor_total) >= 50 && (!t.level || t.level.toLowerCase().includes('remidi')))
          ? getLevel(t.skor_total).label
          : (t.level || getLevel(t.skor_total).label)
        return [
          i + 1,
          t.murid?.nisn || '-',
          t.murid?.nama || '',
          t.murid?.kelas || '',
          t.tanggal_tes || '',
          t.ayat_dibaca || '',
          Number(t.skor_makhraj) || 0,
          Number(t.skor_tajwid) || 0,
          Number(t.skor_kelancaran) || 0,
          Number(t.skor_total) || 0,
          effLevel,
          (Number(t.skor_total) || 0) >= 50 ? 'TUNTAS' : 'REMIDI',
          t.guru_penguji || '',
          t.catatan || '',
        ]
      }),
      [],
      ['RINGKASAN HASIL ASESMEN KELAS:'],
      [`Total Murid Terdata: ${rows.length} siswa`, `Rata-rata Skor: ${avgScore}`, `Jumlah Tuntas: ${tuntasCount} siswa`, `Wajib Remidi: ${remidiCount} siswa`],
      [],
      [],
      // 3 Kolom Tanda Tangan Resmi (Koordinator PAI, Kurikulum, Kepala Sekolah)
      [
        '',
        'Mengesahkan / Penguji,',
        '',
        '',
        'Mengetahui,',
        '',
        '',
        `Banyuwangi, ${today}`,
      ],
      [
        '',
        'Koordinator Guru PAI,',
        '',
        '',
        'Urusan Kurikulum,',
        '',
        '',
        'Kepala SMP Negeri 2 Glagah,',
      ],
      [],
      [],
      [],
      [
        '',
        guruPenguji,
        '',
        '',
        '( .................................................... )',
        '',
        '',
        'SRIATUN, S.Pd.',
      ],
      [
        '',
        'Guru Pendidikan Agama Islam',
        '',
        '',
        'NIP. .........................................',
        '',
        '',
        'NIP. 197006061999032006',
      ],
    ]

    const ws = XLSX.utils.aoa_to_sheet(wsData)

    // Set column widths
    ws['!cols'] = [
      { wch: 5 },  // No
      { wch: 15 }, // NISN
      { wch: 30 }, // Nama
      { wch: 10 }, // Kelas
      { wch: 14 }, // Tanggal
      { wch: 28 }, // Surat/Ayat
      { wch: 18 }, // Makhraj
      { wch: 18 }, // Tajwid
      { wch: 20 }, // Kelancaran
      { wch: 16 }, // Total
      { wch: 20 }, // Level
      { wch: 16 }, // Status
      { wch: 26 }, // Penguji
      { wch: 35 }, // Catatan
    ]

    XLSX.utils.book_append_sheet(wb, ws, 'Rekap Resmi')
    const fileName = `Lembar_Resmi_Nilai_AlQuran_SMPN2Glagah_${kelas ? `Kelas_${kelas}` : 'Semua_Kelas'}_${getLocalTodayDate()}.xlsx`
    XLSX.writeFile(wb, fileName)
    toast.success('File Excel (.xlsx) resmi berhasil diunduh! 📊')
  } catch (err) {
    console.error(err)
    toast.error('Gagal membuat file Excel: ' + err.message)
  }
}

// ── Word Export (.doc) siap cetak dan edit di Microsoft Word ─────────────────
function exportWord(rows, kelas) {
  try {
    const today = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
    const avgScore = rows.length
      ? (rows.reduce((s, t) => s + (Number(t.skor_total) || 0), 0) / rows.length).toFixed(1)
      : '0'
    const tuntasCount = rows.filter((r) => (Number(r.skor_total) || 0) >= 50).length
    const remidiCount = rows.length - tuntasCount
    const guruPenguji = rows[0]?.guru_penguji || 'AJI BAGUS KHOIRI, S.Pd.'

    const rowsHtml = rows.map((t, i) => {
      const effLevel = (Number(t.skor_total) >= 50 && (!t.level || t.level.toLowerCase().includes('remidi')))
        ? getLevel(t.skor_total).label
        : (t.level || getLevel(t.skor_total).label)
      return `
      <tr>
        <td style="text-align: center;">${i + 1}</td>
        <td style="text-align: center; font-family: monospace;">${escapeHtml(t.murid?.nisn || '-')}</td>
        <td style="font-weight: bold;">${escapeHtml(t.murid?.nama || '-')}</td>
        <td style="text-align: center;">${escapeHtml(t.murid?.kelas || '-')}</td>
        <td style="text-align: center;">${escapeHtml(t.tanggal_tes || '-')}</td>
        <td style="text-align: center;">${t.skor_makhraj ?? '-'}</td>
        <td style="text-align: center;">${t.skor_tajwid ?? '-'}</td>
        <td style="text-align: center;">${t.skor_kelancaran ?? '-'}</td>
        <td style="text-align: center; font-weight: bold; background-color: #f1f5f9;">${t.skor_total ?? '-'}</td>
        <td style="text-align: center;">${escapeHtml(effLevel)}</td>
        <td style="text-align: center; font-weight: bold; color: ${(Number(t.skor_total) || 0) >= 50 ? '#166534' : '#991b1b'};">
          ${(Number(t.skor_total) || 0) >= 50 ? 'TUNTAS' : 'REMIDI'}
        </td>
      </tr>
    `}).join('')

    const docContent = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset='utf-8'>
        <title>Rekapitulasi Hasil Tes Baca Al-Qur'an</title>
        <!--[if gte mso 9]>
        <xml>
          <w:WordDocument>
            <w:View>Print</w:View>
            <w:Zoom>100</w:Zoom>
            <w:DoNotOptimizeForBrowser/>
          </w:WordDocument>
        </xml>
        <![endif]-->
        <style>
          @page Section1 {
            size: 841.9pt 595.3pt;
            mso-page-orientation: landscape;
            margin: 36.0pt 36.0pt 36.0pt 36.0pt;
          }
          div.Section1 { page: Section1; }
          body { font-family: 'Times New Roman', Times, serif; font-size: 11pt; color: #000; }
          table { width: 100%; border-collapse: collapse; }
          th { border: 1px solid #000; padding: 6px 4px; background-color: #e2e8f0; font-size: 9.5pt; font-weight: bold; }
          td { border: 1px solid #000; padding: 5px 4px; font-size: 9.5pt; }
          .kop-title { font-size: 16pt; font-weight: bold; margin: 0; }
          .kop-sub { font-size: 9pt; margin: 1px 0; }
          .divider-double { border-top: 3px solid #000; border-bottom: 1px solid #000; height: 3px; margin: 6px 0 14px; }
        </style>
      </head>
      <body>
        <div class="Section1">
          <!-- Kop Surat Resmi Sekolah dengan Logo -->
          <table style="border: none; width: 100%; margin-bottom: 4px;">
            <tr style="border: none;">
              <td style="border: none; width: 80px; text-align: center; vertical-align: middle;">
                <img src="${window.location.origin}/logo-smpn2glagah.png" width="70" height="70" alt="Logo" style="object-fit: contain;" />
              </td>
              <td style="border: none; text-align: center; vertical-align: middle;">
                <p style="margin: 0; font-size: 11pt; font-weight: bold; text-transform: uppercase; letter-spacing: 1px;">
                  Pemerintah Kabupaten Banyuwangi &middot; Dinas Pendidikan
                </p>
                <p class="kop-title">SMP NEGERI 2 GLAGAH</p>
                <p class="kop-sub">Jl. Raya Glagah, Kecamatan Glagah, Kabupaten Banyuwangi, Jawa Timur 68432</p>
                <p class="kop-sub">Laman: smpn2glagah.sch.id &middot; Pos-el: info@smpn2glagah.sch.id &middot; NPSN: 20525649</p>
              </td>
              <td style="border: none; width: 80px;"></td>
            </tr>
          </table>
          <div class="divider-double"></div>

          <!-- Judul Dokumen -->
          <div style="text-align: center; margin-bottom: 12px;">
            <h3 style="margin: 0; font-size: 13pt; font-weight: bold; text-transform: uppercase; text-decoration: underline;">
              LEMBAR REKAPITULASI RESMI HASIL ASESMEN BACA AL-QUR'AN (TILAWAH)
            </h3>
            <p style="margin: 3px 0 0; font-size: 10pt;">
              Tahun Ajaran ${new Date().getFullYear()}/${new Date().getFullYear() + 1} &middot; ${kelas ? `Kelas: ${kelas}` : 'Semua Kelas'} &middot; Tanggal: ${today}
            </p>
          </div>

          <!-- Tabel Data Murid -->
          <table>
            <thead>
              <tr>
                <th style="width: 25px;">No</th>
                <th style="width: 85px;">NISN</th>
                <th>Nama Peserta Didik</th>
                <th style="width: 50px;">Kelas</th>
                <th style="width: 80px;">Tanggal</th>
                <th style="width: 60px;">Makhraj (35%)</th>
                <th style="width: 60px;">Tajwid (40%)</th>
                <th style="width: 65px;">Kelancaran (25%)</th>
                <th style="width: 55px;">Total</th>
                <th style="width: 100px;">Predikat</th>
                <th style="width: 65px;">Status</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>

          <!-- Ringkasan Statistik Kelas -->
          <div style="margin-top: 10px; font-size: 9.5pt;">
            <p style="margin: 2px 0;"><strong>Ringkasan Hasil Penilaian:</strong></p>
            <p style="margin: 1px 0;">Total Peserta Didik: <strong>${rows.length}</strong> &middot; Rata-rata Skor: <strong>${avgScore}</strong> &middot; Tuntas: <strong>${tuntasCount} siswa</strong> &middot; Wajib Remidial: <strong>${remidiCount} siswa</strong></p>
          </div>

          <!-- 3 Kolom Tanda Tangan Resmi (Koordinator PAI, Kurikulum, Kepala Sekolah) -->
          <table style="border: none; width: 100%; margin-top: 25px; page-break-inside: avoid;">
            <tr style="border: none;">
              <td style="border: none; width: 33%; text-align: center; vertical-align: top;">
                <p style="margin: 0;">Mengesahkan / Penguji,</p>
                <p style="margin: 1px 0 60px; font-weight: bold;">Koordinator Guru PAI</p>
                <p style="margin: 0; font-weight: bold; text-decoration: underline;">${escapeHtml(guruPenguji)}</p>
                <p style="margin: 1px 0; font-size: 9pt;">Guru Pendidikan Agama Islam</p>
              </td>

              <td style="border: none; width: 33%; text-align: center; vertical-align: top;">
                <p style="margin: 0;">Mengetahui,</p>
                <p style="margin: 1px 0 60px; font-weight: bold;">Urusan Kurikulum</p>
                <p style="margin: 0; font-weight: bold; text-decoration: underline;">( .................................................... )</p>
                <p style="margin: 1px 0; font-size: 9pt;">NIP. .........................................</p>
              </td>

              <td style="border: none; width: 34%; text-align: center; vertical-align: top;">
                <p style="margin: 0;">Banyuwangi, ${today}</p>
                <p style="margin: 1px 0 60px; font-weight: bold;">Kepala SMP Negeri 2 Glagah</p>
                <p style="margin: 0; font-weight: bold; text-decoration: underline;">SRIATUN, S.Pd.</p>
                <p style="margin: 1px 0; font-size: 9pt;">NIP. 197006061999032006</p>
              </td>
            </tr>
          </table>
        </div>
      </body>
      </html>
    `

    const blob = new Blob(['\ufeff', docContent], { type: 'application/msword' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `Lembar_Resmi_Nilai_AlQuran_SMPN2Glagah_${kelas ? `Kelas_${kelas}` : 'Semua_Kelas'}_${getLocalTodayDate()}.doc`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    toast.success('File Word (.doc) resmi berhasil diunduh! 📝')
  } catch (err) {
    console.error(err)
    toast.error('Gagal export Word: ' + err.message)
  }
}

// ── Main Page ─────────────────────────────────────────────
export default function Reports() {
  const [data, setData]         = useState([])
  const [loading, setLoading]   = useState(false)
  const [classes, setClasses]   = useState([])
  const [filterKelas, setFilterKelas] = useState('')
  const [dateFrom, setDateFrom]       = useState('')
  const [dateTo, setDateTo]           = useState('')
  const [fetched, setFetched]         = useState(false)

  // Fetch classes
  useEffect(() => {
    supabase.from('murid').select('kelas').order('kelas').then(({ data: d }) => {
      const unique = [...new Set((d || []).map((r) => r.kelas))].filter(Boolean)
      setClasses(unique)
    })
  }, [])

  const fetchReport = async () => {
    setLoading(true)
    const selectStr = filterKelas
      ? '*, murid:murid_id!inner(nama, kelas, nisn)'
      : '*, murid:murid_id(nama, kelas, nisn)'

    const { data: rows, error } = await fetchAllRows((from, to) => {
      let query = supabase
        .from('hasil_tes')
        .select(selectStr)
        .order('tanggal_tes', { ascending: false })
        .range(from, to)

      if (dateFrom)    query = query.gte('tanggal_tes', dateFrom)
      if (dateTo)      query = query.lte('tanggal_tes', dateTo)
      if (filterKelas) query = query.eq('murid.kelas', filterKelas)
      return query
    })

    if (error) { toast.error('Gagal memuat data'); setLoading(false); return }

    setData(rows || [])
    setFetched(true)
    setLoading(false)
  }

  // Level distribution
  const dist = LEVEL_META.reduce((acc, lv) => {
    acc[lv.label] = data.filter((t) => matchLevel(t.level, lv.key, t.skor_total)).length
    return acc
  }, {})

  const avgScore = data.length
    ? (data.reduce((s, t) => s + (Number(t.skor_total) || 0), 0) / data.length).toFixed(1)
    : '—'

  const tuntasCount = data.filter((t) => (Number(t.skor_total) || 0) >= 50).length
  const remidiCount = data.length - tuntasCount

  // Cari level dengan jumlah murid TERBANYAK secara akurat
  let bestLevel = null
  let maxCount = -1
  LEVEL_META.forEach((lv) => {
    const count = dist[lv.label] || 0
    if (count > maxCount) {
      maxCount = count
      bestLevel = lv
    }
  })
  const mostFrequentLevel = (data.length > 0 && maxCount > 0) ? bestLevel : null

  return (
    <div className="max-w-5xl w-full mx-auto space-y-6 min-w-0">
      {/* Header (Hidden on print) */}
      <div className="animate-in print:hidden">
        <h1 className="section-title flex items-center gap-2">
          <BarChart3 className="w-6 h-6" style={{ color: '#d4af37' }} />
          Rekap &amp; Laporan Nilai
        </h1>
        <p className="text-sm mt-1" style={{ color: '#94a3b8' }}>
          Distribusi capaian level, statistik kelas, cetak lembar resmi, dan ekspor Word / Excel
        </p>
      </div>

      {/* ── Filter Card (Hidden on print) ── */}
      <div className="card p-5 space-y-4 animate-in print:hidden">
        <h2 className="font-semibold text-sm flex items-center gap-2 text-slate-200">
          <Filter className="w-4 h-4" style={{ color: '#d4af37' }} />
          Filter Rekapitulasi
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="label" htmlFor="filter-kelas">Pilih Kelas</label>
            <select
              id="filter-kelas"
              className="input-field"
              value={filterKelas}
              onChange={(e) => setFilterKelas(e.target.value)}
            >
              <option value="">Semua Kelas</option>
              {classes.map((k) => (
                <option key={k} value={k}>Kelas {k}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="filter-from">Dari Tanggal</label>
            <input
              id="filter-from"
              type="date"
              className="input-field"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
            />
          </div>
          <div>
            <label className="label" htmlFor="filter-to">Sampai Tanggal</label>
            <input
              id="filter-to"
              type="date"
              className="input-field"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
            />
          </div>
        </div>
        <div className="flex justify-end pt-1">
          <button
            id="generate-report-btn"
            className="btn-primary flex items-center gap-2"
            onClick={fetchReport}
            disabled={loading}
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <BarChart3 className="w-4 h-4" />}
            <span>{loading ? 'Memuat Data…' : 'Generate Laporan'}</span>
          </button>
        </div>
      </div>

      {/* ── Results Area (Screen View) ── */}
      {fetched && (
        <>
          {/* KPI Summary (Hidden on print) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-in print:hidden">
            <div className="kpi-card kpi-indigo">
              <p className="text-[11px] font-bold uppercase tracking-widest mb-1 text-slate-400">
                Total Tes Terdata
              </p>
              <p className="text-3xl font-black text-indigo-300">{data.length}</p>
              <p className="text-xs mt-1 text-slate-400">
                {filterKelas ? `Kelas ${filterKelas}` : 'Semua kelas'}
              </p>
            </div>
            <div className="kpi-card kpi-gold">
              <p className="text-[11px] font-bold uppercase tracking-widest mb-1 text-slate-400">
                Rata-rata Skor
              </p>
              <p className="text-3xl font-black text-yellow-300">{avgScore}</p>
              <p className="text-xs mt-1 text-slate-400">Skor tertimbang</p>
            </div>
            <div className="kpi-card kpi-blue">
              <p className="text-[11px] font-bold uppercase tracking-widest mb-1 text-slate-400">
                Level Terbanyak
              </p>
              <p className="text-xl font-bold flex items-center gap-2 mt-1 truncate" style={{ color: mostFrequentLevel?.color || '#cbd5e1' }}>
                <span>{mostFrequentLevel?.emoji || '—'}</span>
                <span className="truncate">{mostFrequentLevel?.label || '—'}</span>
              </p>
              <p className="text-xs mt-1 text-slate-400">
                {mostFrequentLevel ? `${dist[mostFrequentLevel.label]} murid` : 'Belum ada data'}
              </p>
            </div>
          </div>

          {/* Chart Card (Hidden on print) */}
          <div className="card p-6 space-y-4 animate-in print:hidden">
            <h2 className="font-semibold text-sm flex items-center gap-2 text-slate-200">
              <TrendingUp className="w-4 h-4" style={{ color: '#d4af37' }} />
              Distribusi Tingkat Kemampuan
            </h2>
            <LevelChart dist={dist} total={data.length} />
          </div>

          {/* Action Bar (Hidden on print) */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 animate-in print:hidden">
            <p className="text-sm font-semibold text-slate-300">
              Ditemukan <span className="text-white font-bold">{data.length}</span> rekam penilaian
              {filterKelas && ` untuk Kelas ${filterKelas}`}
            </p>
            <div className="flex gap-2.5 flex-wrap">
              <button
                id="export-excel-btn"
                className="btn-gold flex items-center gap-2 text-xs py-2 px-3.5 shadow-md"
                onClick={() => exportExcel(data, filterKelas)}
                disabled={data.length === 0}
                title="Unduh rekapitulasi nilai resmi dalam format Microsoft Excel (.xlsx)"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-950" />
                <span>Download Excel (.xlsx)</span>
              </button>

              <button
                id="export-word-btn"
                className="btn-secondary flex items-center gap-2 text-xs py-2 px-3.5 shadow-md"
                onClick={() => exportWord(data, filterKelas)}
                disabled={data.length === 0}
                style={{
                  background: 'rgba(59,130,246,0.15)',
                  border: '1px solid rgba(59,130,246,0.35)',
                  color: '#93c5fd',
                }}
                title="Unduh lembar resmi siap cetak & edit dalam format Microsoft Word (.doc)"
              >
                <FileText className="w-4 h-4 text-blue-400" />
                <span>Download Word (.doc)</span>
              </button>

              <button
                id="print-report-btn"
                className="btn-secondary flex items-center gap-2 text-xs py-2 px-3.5 shadow-md"
                onClick={() => window.print()}
                disabled={data.length === 0}
                title="Cetak langsung atau simpan sebagai PDF resmi"
              >
                <Printer className="w-4 h-4 text-amber-400" />
                <span>Cetak Lembar Resmi</span>
              </button>
            </div>
          </div>

          {/* Data preview on screen */}
          {data.length > 0 && (
            <>
              {/* ── Mobile Card List (Mobile only) ── */}
              <div className="block md:hidden space-y-3 animate-in print:hidden">
                {data.slice(0, 30).map((t, i) => (
                  <div key={t.id} className="card p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-bold text-sm text-slate-100 truncate">
                          {i + 1}. {t.murid?.nama || '-'}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          Kelas {t.murid?.kelas} · NISN: {t.murid?.nisn || '-'}
                        </p>
                      </div>
                      <span className="text-base font-black text-amber-300 flex-shrink-0">
                        {t.skor_total}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 py-2 border-y border-white/5 text-center text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 block">Makhraj</span>
                        <span className="font-semibold text-slate-200">{t.skor_makhraj ?? '—'}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block">Tajwid</span>
                        <span className="font-semibold text-slate-200">{t.skor_tajwid ?? '—'}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block">Kelancaran</span>
                        <span className="font-semibold text-slate-200">{t.skor_kelancaran ?? '—'}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-400">
                        {t.tanggal_tes ? new Date(t.tanggal_tes).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '-'}
                      </span>
                      {(() => {
                        const effLevel = (Number(t.skor_total) >= 50 && (!t.level || t.level.toLowerCase().includes('remidi')))
                          ? getLevel(t.skor_total).label
                          : (t.level || getLevel(t.skor_total).label)
                        const lm = getLevelMeta(effLevel, t.skor_total)
                        return (
                          <span
                            className="badge-level text-[10px]"
                            style={{
                              background: lm.bg,
                              color: lm.color,
                              border: `1px solid ${lm.color}40`,
                            }}
                          >
                            {lm.emoji} {effLevel}
                          </span>
                        )
                      })()}
                    </div>
                  </div>
                ))}
                {data.length > 30 && (
                  <p className="text-xs text-center py-2 text-slate-400">
                    Menampilkan 30 dari {data.length} baris di tampilan mobile. Gunakan <strong>Download Excel</strong> atau <strong>Word</strong> untuk seluruh data.
                  </p>
                )}
              </div>

              {/* ── Desktop Table ── */}
              <div className="hidden md:block card overflow-hidden animate-in print:hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b text-xs uppercase tracking-wider"
                          style={{ borderColor: 'rgba(255,255,255,0.08)', color: '#64748b' }}>
                        <th className="px-4 py-3 text-left w-12">#</th>
                        <th className="px-4 py-3 text-left">Nama Murid</th>
                        <th className="px-4 py-3 text-left w-20">Kelas</th>
                        <th className="px-4 py-3 text-left w-28">Tanggal</th>
                        <th className="px-4 py-3 text-center w-20">Makhraj</th>
                        <th className="px-4 py-3 text-center w-20">Tajwid</th>
                        <th className="px-4 py-3 text-center w-20">Lancar</th>
                        <th className="px-4 py-3 text-center w-20">Total</th>
                        <th className="px-4 py-3 text-left w-36">Level</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {data.map((t, i) => (
                        <tr key={t.id} className="hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-2.5 text-xs text-slate-500 font-mono">{i + 1}</td>
                          <td className="px-4 py-2.5">
                            <p className="font-semibold text-slate-200">{t.murid?.nama || '-'}</p>
                            <p className="text-[11px] text-slate-500 font-mono">NISN: {t.murid?.nisn || '-'}</p>
                          </td>
                          <td className="px-4 py-2.5 text-xs text-slate-400">{t.murid?.kelas}</td>
                          <td className="px-4 py-2.5 text-xs text-slate-400">
                            {t.tanggal_tes ? new Date(t.tanggal_tes).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) : '-'}
                          </td>
                          {[t.skor_makhraj, t.skor_tajwid, t.skor_kelancaran].map((s, si) => (
                            <td key={si} className="px-4 py-2.5 text-center font-mono text-xs text-slate-400">{s ?? '—'}</td>
                          ))}
                          <td className="px-4 py-2.5 text-center">
                            <span className="font-black text-amber-300">{t.skor_total}</span>
                          </td>
                          <td className="px-4 py-2.5">
                            {(() => {
                              const effLevel = (Number(t.skor_total) >= 50 && (!t.level || t.level.toLowerCase().includes('remidi')))
                                ? getLevel(t.skor_total).label
                                : (t.level || getLevel(t.skor_total).label)
                              const lm = getLevelMeta(effLevel, t.skor_total)
                              return (
                                <span
                                  className="badge-level text-[10px]"
                                  style={{
                                    background: lm.bg,
                                    color: lm.color,
                                    border: `1px solid ${lm.color}40`,
                                  }}
                                >
                                  {lm.emoji} {effLevel}
                                </span>
                              )
                            })()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {data.length > 50 && (
                    <p className="text-xs text-center py-3 text-slate-500">
                      Menampilkan seluruh {data.length} baris data. Klik <strong>Download Excel</strong> atau <strong>Download Word</strong> untuk mengunduh laporan resmi.
                    </p>
                  )}
                </div>
              </div>
            </>
          )}

          {/* ══════════════════════════════════════════════════════════
              PRINTABLE TEMPLATE (Hanya Tampil Saat window.print / Cetak)
              ══════════════════════════════════════════════════════════ */}
          <div className="hidden print:block text-black bg-white p-6 font-sans text-xs">
            {/* Kop Surat Resmi Sekolah dengan Logo */}
            <div className="flex items-center justify-between pb-2 mb-3 border-b-4 border-double border-black">
              <img
                src="/logo-smpn2glagah.png"
                alt="Logo SMPN 2 Glagah"
                className="w-20 h-20 object-contain flex-shrink-0"
              />
              <div className="flex-1 text-center px-4">
                <h3 className="text-xs uppercase font-bold tracking-widest m-0 text-gray-800">
                  Pemerintah Kabupaten Banyuwangi · Dinas Pendidikan
                </h3>
                <h1 className="text-xl uppercase font-black tracking-wide my-1 text-black">
                  SMP NEGERI 2 GLAGAH
                </h1>
                <p className="text-[11px] text-gray-700 m-0">
                  Jl. Raya Glagah, Kecamatan Glagah, Kabupaten Banyuwangi, Jawa Timur · Kode Pos 68432
                </p>
                <p className="text-[10px] text-gray-600 m-0">
                  Laman Resmi: smpn2glagah.sch.id · Pos-el: info@smpn2glagah.sch.id · NPSN: 20525649
                </p>
              </div>
              <div className="w-20 flex-shrink-0" />
            </div>

            {/* Judul Dokumen */}
            <div className="text-center mb-4">
              <h2 className="text-sm font-bold uppercase underline tracking-wider mb-1">
                LEMBAR REKAPITULASI RESMI HASIL ASESMEN BACA AL-QUR'AN (TILAWAH)
              </h2>
              <p className="text-[11px] text-gray-700">
                Tahun Ajaran {new Date().getFullYear()}/{new Date().getFullYear() + 1}
                {filterKelas ? ` — Kelas: ${filterKelas}` : ' — Semua Kelas'} · Tanggal: {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>

            {/* Tabel Data Rekapitulasi */}
            <table className="w-full text-[11px] border-collapse border border-black mb-3">
              <thead>
                <tr className="bg-gray-100 font-bold text-center">
                  <th className="border border-black p-1.5 w-7">No</th>
                  <th className="border border-black p-1.5 w-24">NISN</th>
                  <th className="border border-black p-1.5 text-left">Nama Peserta Didik</th>
                  <th className="border border-black p-1.5 w-14">Kelas</th>
                  <th className="border border-black p-1.5 w-20">Tanggal</th>
                  <th className="border border-black p-1.5 w-14">Makhraj (35%)</th>
                  <th className="border border-black p-1.5 w-14">Tajwid (40%)</th>
                  <th className="border border-black p-1.5 w-14">Lancar (25%)</th>
                  <th className="border border-black p-1.5 w-14 bg-gray-200">Total</th>
                  <th className="border border-black p-1.5 w-24">Predikat Level</th>
                  <th className="border border-black p-1.5 w-16">Status</th>
                </tr>
              </thead>
              <tbody>
                {data.map((t, i) => {
                  const effLevel = (Number(t.skor_total) >= 50 && (!t.level || t.level.toLowerCase().includes('remidi')))
                    ? getLevel(t.skor_total).label
                    : (t.level || getLevel(t.skor_total).label)
                  return (
                    <tr key={t.id} className="text-center">
                      <td className="border border-black p-1">{i + 1}</td>
                      <td className="border border-black p-1 font-mono">{t.murid?.nisn || '-'}</td>
                      <td className="border border-black p-1 text-left font-semibold">{t.murid?.nama || '-'}</td>
                      <td className="border border-black p-1">{t.murid?.kelas || '-'}</td>
                      <td className="border border-black p-1 whitespace-nowrap">{t.tanggal_tes || '-'}</td>
                      <td className="border border-black p-1">{t.skor_makhraj}</td>
                      <td className="border border-black p-1">{t.skor_tajwid}</td>
                      <td className="border border-black p-1">{t.skor_kelancaran}</td>
                      <td className="border border-black p-1 font-bold bg-gray-50">{t.skor_total}</td>
                      <td className="border border-black p-1 font-semibold">{effLevel}</td>
                      <td className="border border-black p-1 font-bold" style={{ color: (Number(t.skor_total) || 0) >= 50 ? '#15803d' : '#b91c1c' }}>
                        {(Number(t.skor_total) || 0) >= 50 ? 'Tuntas' : 'Remidi'}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>

            {/* Box Statistik Ringkasan */}
            <div className="flex justify-between items-center text-[11px] border border-black p-2 bg-gray-50 mb-6">
              <span>Total Peserta Didik: <strong>{data.length} anak</strong></span>
              <span>Rata-rata Skor: <strong>{avgScore}</strong></span>
              <span>Tuntas: <strong>{tuntasCount} siswa</strong></span>
              <span>Wajib Remidi: <strong>{remidiCount} siswa</strong></span>
            </div>

            {/* 3 Kolom Tanda Tangan Resmi (Koordinator PAI, Urusan Kurikulum, Kepala Sekolah) */}
            <div className="grid grid-cols-3 gap-6 text-center text-[11px] pt-2" style={{ pageBreakInside: 'avoid' }}>
              {/* Kolom 1: Koordinator Guru PAI */}
              <div>
                <p className="m-0">Mengesahkan / Penguji,</p>
                <p className="font-bold m-0 mb-16">Koordinator Guru PAI</p>
                <p className="font-bold underline m-0">{data[0]?.guru_penguji || 'AJI BAGUS KHOIRI, S.Pd.'}</p>
                <p className="text-[10px] text-gray-700 m-0">Guru Pendidikan Agama Islam</p>
              </div>

              {/* Kolom 2: Urusan Kurikulum */}
              <div>
                <p className="m-0">Mengetahui,</p>
                <p className="font-bold m-0 mb-16">Urusan Kurikulum</p>
                <p className="font-bold underline m-0">( .................................................... )</p>
                <p className="text-[10px] text-gray-700 m-0">NIP. .........................................</p>
              </div>

              {/* Kolom 3: Kepala SMP Negeri 2 Glagah */}
              <div>
                <p className="m-0">Banyuwangi, {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                <p className="font-bold m-0 mb-16">Kepala SMP Negeri 2 Glagah</p>
                <p className="font-bold underline m-0">SRIATUN, S.Pd.</p>
                <p className="text-[10px] text-gray-700 m-0">NIP. 197006061999032006</p>
              </div>
            </div>
          </div>
        </>
      )}

      {!fetched && !loading && (
        <div className="card p-16 text-center animate-in print:hidden">
          <BarChart3 className="w-14 h-14 mx-auto mb-4" style={{ color: '#1e293b' }} />
          <p className="font-medium text-slate-400">
            Pilih kelas/tanggal dan klik <span style={{ color: '#d4af37' }}>Generate Laporan</span> untuk melihat data &amp; ekspor
          </p>
        </div>
      )}
    </div>
  )
}
