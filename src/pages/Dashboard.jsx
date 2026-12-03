import { useEffect, useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { LEVELS } from '../utils/scoring'
import { fetchAllRows } from '../utils/supabaseHelpers'
import {
  Users, ClipboardList, TrendingUp, Plus, Search,
  ChevronRight, ChevronLeft, Calendar, BookOpen, Loader2,
  PieChart, Filter, RotateCcw, X, ArrowUpDown, CheckCircle2,
  Clock, Award,
} from 'lucide-react'
import toast from 'react-hot-toast'

const PAGE_SIZE = 24

// ── Avatar colour pool ────────────────────────────────────
const AVATAR_GRADIENTS = [
  'linear-gradient(135deg,#6366f1,#4338ca)',
  'linear-gradient(135deg,#3b82f6,#1d4ed8)',
  'linear-gradient(135deg,#8b5cf6,#6d28d9)',
  'linear-gradient(135deg,#06b6d4,#0e7490)',
  'linear-gradient(135deg,#10b981,#047857)',
  'linear-gradient(135deg,#f59e0b,#b45309)',
  'linear-gradient(135deg,#ec4899,#be185d)',
  'linear-gradient(135deg,#14b8a6,#0f766e)',
]
function avatarGradient(id = '') {
  const h = [...id].reduce((a, c) => a + c.charCodeAt(0), 0)
  return AVATAR_GRADIENTS[h % AVATAR_GRADIENTS.length]
}

// ── Level meta ────────────────────────────────────────────
const LEVEL_META = [
  { key: 'mumtaz',   label: 'Mumtaz (Tartil)',          emoji: '🌟', color: '#d4af37', stroke: '#d4af37' },
  { key: 'mahir',    label: 'Mahir',                    emoji: '✅', color: '#10b981', stroke: '#10b981' },
  { key: 'menengah', label: 'Menengah',                 emoji: '📈', color: '#f59e0b', stroke: '#f59e0b' },
  { key: 'dasar',    label: 'Dasar (Cukup)',            emoji: '📚', color: '#3b82f6', stroke: '#3b82f6' },
  { key: 'remidi',   label: 'Remidi (Wajib Mengulang)', emoji: '⚠️', color: '#ef4444', stroke: '#ef4444' },
  { key: 'belum',    label: 'Belum Tes',                emoji: '⏳', color: '#475569', stroke: '#64748b' },
]

// ── SVG Donut Chart ───────────────────────────────────────
function DonutChart({ segments, total }) {
  const size   = 200
  const cx     = size / 2
  const cy     = size / 2
  const R      = 72   // outer radius
  const rInner = 46   // inner (hole) radius
  const [hovered, setHovered] = useState(null)

  // Build arc paths from segments
  let cumAngle = -90 // start at top
  const arcs = segments
    .filter((s) => s.count > 0)
    .map((s) => {
      const angle = (s.count / total) * 360
      const startAngle = cumAngle
      cumAngle += angle
      return { ...s, startAngle, angle }
    })

  const polarToXY = (angleDeg, r) => {
    const rad = (angleDeg * Math.PI) / 180
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    }
  }

  const describeSlice = (startAngle, angle) => {
    if (angle >= 360) {
      return `M ${cx + R} ${cy} A ${R} ${R} 0 1 1 ${cx + R - 0.001} ${cy}
              L ${cx + rInner - 0.001} ${cy} A ${rInner} ${rInner} 0 1 0 ${cx + rInner} ${cy} Z`
    }
    const endAngle = startAngle + angle
    const outer1 = polarToXY(startAngle, R)
    const outer2 = polarToXY(endAngle,   R)
    const inner1 = polarToXY(startAngle, rInner)
    const inner2 = polarToXY(endAngle,   rInner)
    const large = angle > 180 ? 1 : 0
    return `
      M ${outer1.x} ${outer1.y}
      A ${R} ${R} 0 ${large} 1 ${outer2.x} ${outer2.y}
      L ${inner2.x} ${inner2.y}
      A ${rInner} ${rInner} 0 ${large} 0 ${inner1.x} ${inner1.y}
      Z
    `
  }

  const hoveredSeg = hovered !== null ? arcs[hovered] : null

  return (
    <div className="flex flex-col items-center gap-4">
      {/* SVG Donut */}
      <div className="relative">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="drop-shadow-lg"
        >
          {/* Background circle */}
          <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(30,41,59,0.8)" strokeWidth={R - rInner} />

          {/* Segments */}
          {arcs.map((s, i) => (
            <path
              key={s.label}
              d={describeSlice(s.startAngle, s.angle)}
              fill={s.color}
              opacity={hovered === null || hovered === i ? 1 : 0.3}
              style={{
                cursor: 'pointer',
                transition: 'opacity 0.2s, transform 0.2s',
                transformOrigin: `${cx}px ${cy}px`,
                transform: hovered === i ? 'scale(1.05)' : 'scale(1)',
                filter: hovered === i ? `drop-shadow(0 0 8px ${s.color}99)` : 'none',
              }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            />
          ))}

          {/* Gap lines between segments */}
          {arcs.map((s) => {
            const p = polarToXY(s.startAngle, R + 2)
            const q = polarToXY(s.startAngle, rInner - 2)
            return (
              <line
                key={`gap-${s.label}`}
                x1={p.x} y1={p.y} x2={q.x} y2={q.y}
                stroke="#0b0f19" strokeWidth="1.5"
              />
            )
          })}

          {/* Center text */}
          <text x={cx} y={cy - 10} textAnchor="middle" fontSize="26" fontWeight="800"
                fill={hoveredSeg ? hoveredSeg.color : '#f8fafc'}
                style={{ transition: 'fill 0.2s' }}>
            {hoveredSeg ? hoveredSeg.count : total}
          </text>
          <text x={cx} y={cy + 8} textAnchor="middle" fontSize="9" fontWeight="600"
                fill={hoveredSeg ? hoveredSeg.color : '#64748b'}
                style={{ letterSpacing: '0.08em', transition: 'fill 0.2s' }}>
            {hoveredSeg ? hoveredSeg.label.split(' ')[0].toUpperCase() : 'TOTAL MURID'}
          </text>
          {hoveredSeg && (
            <text x={cx} y={cy + 20} textAnchor="middle" fontSize="9"
                  fill="#475569">
              {((hoveredSeg.count / total) * 100).toFixed(1)}%
            </text>
          )}
        </svg>
      </div>

      {/* Segment count chips below donut on desktop */}
      <div className="flex flex-wrap justify-center gap-2 max-w-xs">
        {segments.map((s) => {
          if (s.count === 0) return null
          const pct = ((s.count / total) * 100).toFixed(0)
          return (
            <span
              key={s.label}
              className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full"
              style={{
                background: `${s.color}18`,
                color: s.color,
                border: `1px solid ${s.color}40`,
              }}
            >
              <span>{s.emoji}</span>
              <span>{s.label.split(' ')[0]}</span>
              <span className="font-bold font-mono opacity-80">{s.count} ({pct}%)</span>
            </span>
          )
        })}
      </div>
    </div>
  )
}

// ── KPI Card ──────────────────────────────────────────────
function KpiCard({ icon: Icon, label, value, sub, variant }) {
  const borderStyles = {
    indigo: { borderTop: '3px solid #6366f1' },
    blue:   { borderTop: '3px solid #3b82f6' },
    gold:   { borderTop: '3px solid #d4af37' },
  }
  return (
    <div
      className="card card-hover p-4 sm:p-5 flex flex-col justify-between"
      style={borderStyles[variant]}
    >
      <div className="flex items-center justify-between mb-2">
        <p className="kpi-label text-[10px] sm:text-xs">{label}</p>
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center bg-white/5">
          <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400" />
        </div>
      </div>
      <div>
        <p className="kpi-value text-2xl sm:text-3xl font-black text-slate-100">{value}</p>
        <p className="text-[10px] sm:text-xs mt-1 text-slate-400 truncate">{sub}</p>
      </div>
    </div>
  )
}

// ── Level Badge ───────────────────────────────────────────
function LevelBadge({ level }) {
  if (!level) return <span className="badge-level level-pemula"><span>—</span></span>
  const l = LEVELS.find((x) => x.label === level) || LEVELS.find((x) => (x.label || '').toLowerCase().includes(level.toLowerCase()))
  const styleMap = {
    'Mumtaz (Tartil)': 'level-mumtaz',
    'Mahir':           'level-mahir',
    'Menengah':        'level-menengah',
    'Dasar':           'level-dasar',
    'Dasar (Cukup)':   'level-dasar',
    'Pemula':          'level-pemula',
    'Remidi':          'level-pemula',
    'Remidi (Wajib Mengulang)': 'level-pemula',
  }
  return (
    <span className={`badge-level ${styleMap[level] || 'level-pemula'}`}>
      <span>{l?.emoji || '📚'}</span>
      <span>{level || '—'}</span>
    </span>
  )
}

// ── Student Card ──────────────────────────────────────────
function StudentCard({ murid, lastTest }) {
  const navigate = useNavigate()
  const grad = avatarGradient(murid.id)

  return (
    <div
      className="card card-hover p-5 flex flex-col gap-3 animate-in"
      onClick={() => navigate(`/students/${murid.id}/history`)}
      id={`student-card-${murid.id}`}
    >
      <div className="flex items-start gap-3">
        <div
          className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 text-base font-bold text-white"
          style={{ background: grad }}
        >
          {murid.nama.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold truncate" style={{ color: '#e2e8f0' }}>{murid.nama}</p>
          <p className="text-xs mt-0.5" style={{ color: '#94a3b8' }}>
            Kelas {murid.kelas} · NISN {murid.nisn || '—'}
          </p>
        </div>
        <ChevronRight className="w-4 h-4 flex-shrink-0 mt-1" style={{ color: '#475569' }} />
      </div>

      {lastTest ? (
        <div className="rounded-xl p-3 space-y-2"
             style={{ background: 'rgba(11,15,25,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex items-center justify-between">
            <LevelBadge level={lastTest.level} />
            <span className="text-xl font-black" style={{ color: '#f8fafc' }}>
              {lastTest.skor_total}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs" style={{ color: '#94a3b8' }}>
            <Calendar className="w-3 h-3" />
            <span>
              {new Date(lastTest.tanggal_tes).toLocaleDateString('id-ID', {
                day: 'numeric', month: 'short', year: 'numeric',
              })}
            </span>
          </div>
        </div>
      ) : (
        <div className="rounded-xl p-3 text-center"
             style={{ background: 'rgba(11,15,25,0.3)', border: '1px dashed rgba(100,116,139,0.3)' }}>
          <p className="text-xs text-slate-400 font-medium">⏳ Belum ada tes</p>
        </div>
      )}

      <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
        <Link to={`/test/new?murid=${murid.id}`} id={`test-new-btn-${murid.id}`}
              className="btn-primary flex-1 text-center text-xs py-2">
          Tes Baru
        </Link>
        <Link to={`/students/${murid.id}/history`} id={`history-btn-${murid.id}`}
              className="btn-secondary flex-1 text-center text-xs py-2">
          Riwayat
        </Link>
      </div>
    </div>
  )
}

// ── Dashboard Page ────────────────────────────────────────
export default function Dashboard() {
  const [allStudents, setAllStudents] = useState([])
  const [lastTests, setLastTests]     = useState({})
  const [loading, setLoading]         = useState(true)

  // Filters State
  const [search, setSearch]           = useState('')
  const [filterKelas, setFilterKelas] = useState('')
  const [filterStatus, setFilterStatus] = useState('all') // 'all' | 'sudah' | 'belum'
  const [filterLevel, setFilterLevel]   = useState('all') // 'all' | 'mumtaz' | 'mahir' | etc.
  const [sortBy, setSortBy]             = useState('nama_asc')
  const [page, setPage]                 = useState(1)

  const [stats, setStats]         = useState({ total: 0, tesHariIni: 0, rataRata: null })
  const [levelDist, setLevelDist] = useState([])

  // ── Fetch global stats + level distribution ──
  const fetchStats = async () => {
    // KPI stats
    const { data: kpiData } = await supabase.rpc('get_dashboard_stats')
    const row = Array.isArray(kpiData) ? kpiData[0] : kpiData
    setStats({
      total:      row?.total_murid ?? 0,
      tesHariIni: row?.tes_hari_ini ?? 0,
      rataRata:   row?.rata_rata_skor != null ? Number(row.rata_rata_skor).toFixed(1) : null,
    })

    // Level distribution: last test per student
    const [{ count: totalMurid }, { data: distData }] = await Promise.all([
      supabase.from('murid').select('*', { count: 'exact', head: true }),
      fetchAllRows((from, to) => supabase.from('last_test_per_murid').select('level').range(from, to)),
    ])

    const counts = {
      'Mumtaz (Tartil)': 0,
      'Mahir': 0,
      'Menengah': 0,
      'Dasar (Cukup)': 0,
      'Remidi (Wajib Mengulang)': 0,
    }
    for (const { level } of (distData || [])) {
      if (!level) continue
      const l = level.toLowerCase()
      if (l.includes('mumtaz')) counts['Mumtaz (Tartil)']++
      else if (l.includes('mahir')) counts['Mahir']++
      else if (l.includes('menengah')) counts['Menengah']++
      else if (l.includes('dasar')) counts['Dasar (Cukup)']++
      else if (l.includes('remidi') || l.includes('pemula')) counts['Remidi (Wajib Mengulang)']++
    }
    const testedCount = (distData || []).length
    const belumTes    = (totalMurid || 0) - testedCount

    const dist = LEVEL_META.map((lv) => ({
      ...lv,
      count: lv.label === 'Belum Tes' ? Math.max(0, belumTes) : (counts[lv.label] || 0),
    }))
    setLevelDist(dist)
  }

  // ── Fetch all students and last tests ──
  const loadAllData = async () => {
    setLoading(true)
    try {
      const [{ data: muridData, error: mErr }, { data: lastTestData, error: tErr }] = await Promise.all([
        fetchAllRows((from, to) => supabase.from('murid').select('*').order('nama', { ascending: true }).range(from, to)),
        fetchAllRows((from, to) => supabase.from('last_test_per_murid').select('*').range(from, to)),
      ])

      if (mErr) throw mErr
      if (tErr) {
        console.error('last_test_per_murid error:', tErr)
        toast.error('Gagal memuat riwayat tes terakhir murid')
      }
      setAllStudents(muridData || [])

      const map = {}
      for (const tes of (lastTestData || [])) {
        map[tes.murid_id] = tes
      }
      setLastTests(map)
    } catch (err) {
      console.error(err)
      toast.error('Gagal memuat data murid')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStats()
    loadAllData()
  }, [])

  // ── Distinct available classes ──
  const availableClasses = useMemo(() => {
    return [...new Set(allStudents.map((s) => s.kelas).filter(Boolean))].sort(
      (a, b) => a.localeCompare(b, 'id', { numeric: true })
    )
  }, [allStudents])

  // ── Filtered and Sorted Students ──
  const filteredStudents = useMemo(() => {
    return allStudents
      .filter((m) => {
        // 1. Text Search (nama, nisn, kelas)
        if (search.trim()) {
          const q = search.toLowerCase().trim()
          const matchNama  = (m.nama || '').toLowerCase().includes(q)
          const matchNisn  = (m.nisn || '').toLowerCase().includes(q)
          const matchKelas = (m.kelas || '').toLowerCase().includes(q)
          if (!matchNama && !matchNisn && !matchKelas) return false
        }

        // 2. Filter Kelas
        if (filterKelas && m.kelas !== filterKelas) {
          return false
        }

        // 3. Filter Status (sudah / belum)
        const test = lastTests[m.id]
        if (filterStatus === 'sudah' && !test) return false
        if (filterStatus === 'belum' && test) return false

        // 4. Filter Level
        if (filterLevel !== 'all') {
          if (!test || !test.level) return false
          const l = test.level.toLowerCase()
          if (filterLevel === 'mumtaz' && !l.includes('mumtaz')) return false
          if (filterLevel === 'mahir' && !l.includes('mahir')) return false
          if (filterLevel === 'menengah' && !l.includes('menengah')) return false
          if (filterLevel === 'dasar' && !l.includes('dasar')) return false
          if (filterLevel === 'remidi' && !l.includes('remidi') && !l.includes('pemula')) return false
        }

        return true
      })
      .sort((a, b) => {
        const testA = lastTests[a.id]
        const testB = lastTests[b.id]

        if (sortBy === 'nama_desc') {
          return b.nama.localeCompare(a.nama, 'id')
        }
        if (sortBy === 'skor_desc') {
          const skorA = testA?.skor_total != null ? Number(testA.skor_total) : -1
          const skorB = testB?.skor_total != null ? Number(testB.skor_total) : -1
          return skorB - skorA
        }
        if (sortBy === 'skor_asc') {
          const skorA = testA?.skor_total != null ? Number(testA.skor_total) : 999
          const skorB = testB?.skor_total != null ? Number(testB.skor_total) : 999
          return skorA - skorB
        }
        if (sortBy === 'terbaru') {
          const dateA = testA?.tanggal_tes ? new Date(testA.tanggal_tes).getTime() : 0
          const dateB = testB?.tanggal_tes ? new Date(testB.tanggal_tes).getTime() : 0
          return dateB - dateA
        }
        // default: nama_asc
        return a.nama.localeCompare(b.nama, 'id')
      })
  }, [allStudents, lastTests, search, filterKelas, filterStatus, filterLevel, sortBy])

  // Reset page to 1 whenever any filter changes
  useEffect(() => {
    setPage(1)
  }, [search, filterKelas, filterStatus, filterLevel, sortBy])

  // Pagination calculation
  const totalCount = filteredStudents.length
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE))
  const paginatedStudents = useMemo(() => {
    const fromIdx = (page - 1) * PAGE_SIZE
    return filteredStudents.slice(fromIdx, fromIdx + PAGE_SIZE)
  }, [filteredStudents, page])

  const from = totalCount === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const to   = Math.min(page * PAGE_SIZE, totalCount)

  // Has active filters
  const isFiltered = Boolean(
    search.trim() || filterKelas || filterStatus !== 'all' || filterLevel !== 'all' || sortBy !== 'nama_asc'
  )

  const handleResetFilters = () => {
    setSearch('')
    setFilterKelas('')
    setFilterStatus('all')
    setFilterLevel('all')
    setSortBy('nama_asc')
    setPage(1)
  }

  // Total for donut & progress coverage
  const chartTotal = levelDist.reduce((s, d) => s + d.count, 0)
  const belumCount = levelDist.find((d) => d.key === 'belum')?.count || 0
  const testedTotal = Math.max(0, chartTotal - belumCount)
  const coveragePct = chartTotal > 0 ? Math.round((testedTotal / chartTotal) * 100) : 0
  const passedTotal = levelDist
    .filter((d) => d.key !== 'belum' && d.key !== 'remidi')
    .reduce((s, d) => s + d.count, 0)
  const passRatePct = testedTotal > 0 ? Math.round((passedTotal / testedTotal) * 100) : 0
  const activeFilterCount = [
    Boolean(search.trim()),
    Boolean(filterKelas),
    filterStatus !== 'all',
    filterLevel !== 'all',
    sortBy !== 'nama_asc',
  ].filter(Boolean).length

  return (
    <div className="max-w-7xl w-full mx-auto space-y-5 md:space-y-8 min-w-0">

      {/* ── Page header ── */}
      <div className="animate-in flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="text-[10px] font-arabic mb-1 hidden sm:block" style={{ color: '#475569' }}>الحمد لله</div>
          <h1 className="section-title text-xl md:text-2xl flex items-center gap-2">
            <BookOpen className="w-5 h-5 md:w-6 md:h-6" style={{ color: '#d4af37' }} />
            Dashboard
          </h1>
          <p className="text-xs md:text-sm mt-0.5 text-slate-400">
            Pantau aktivitas, kemajuan penilaian, dan kelola murid
          </p>
        </div>
        {/* Desktop action buttons */}
        <div className="hidden sm:flex gap-2.5">
          <button
            type="button"
            onClick={() => { fetchStats(); loadAllData(); toast.success('Data dashboard diperbarui') }}
            className="btn-secondary px-3 py-2 flex items-center gap-1.5 text-xs"
            title="Muat ulang data terbaru"
          >
            <RotateCcw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Segarkan</span>
          </button>
          <Link to="/students" id="manage-students-btn"
                className="btn-secondary flex items-center gap-2">
            <Users className="w-4 h-4" /> Kelola Murid
          </Link>
          <Link to="/test/new" id="new-test-btn"
                className="btn-gold flex items-center gap-2">
            <Plus className="w-4 h-4" /> Tes Baru
          </Link>
        </div>
      </div>

      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        <KpiCard icon={Users}         label="Total Murid"    value={stats.total}          sub="Murid terdaftar"     variant="indigo" />
        <KpiCard icon={ClipboardList} label="Tes Hari Ini"  value={stats.tesHariIni}     sub="Penilaian dilakukan" variant="blue" />
        <KpiCard icon={TrendingUp}    label="Rata-rata"      value={stats.rataRata ?? '—'} sub="Dari semua tes"     variant="gold" />
        <KpiCard
          icon={Award}
          label="Ketuntasan"
          value={testedTotal > 0 ? `${passRatePct}%` : '—'}
          sub={`${testedTotal}/${chartTotal || stats.total} sudah dites (${coveragePct}%)`}
          variant="indigo"
        />
      </div>

      {/* ── Progress Coverage Bar ── */}
      {chartTotal > 0 && (
        <div className="card px-4 py-3.5 sm:px-5 animate-in">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
            <span className="font-semibold text-slate-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Progres Pelaksanaan Asesmen Sekolah
            </span>
            <span className="font-mono text-slate-400">
              <strong className="text-emerald-300">{testedTotal}</strong> selesai ·{' '}
              <strong className="text-slate-200">{belumCount}</strong> belum tes ({coveragePct}%)
            </span>
          </div>
          <div className="h-2.5 rounded-full overflow-hidden bg-slate-800/90 border border-white/5">
            <div
              className="h-full rounded-full score-bar-fill"
              style={{
                width: `${coveragePct}%`,
                background: 'linear-gradient(90deg, #6366f1 0%, #10b981 60%, #d4af37 100%)',
              }}
            />
          </div>
        </div>
      )}

      {/* ── Level Distribution Section ── */}
      {chartTotal > 0 && (
        <div className="card p-4 sm:p-6 animate-in space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="section-title text-base sm:text-lg flex items-center gap-2">
              <PieChart className="w-5 h-5" style={{ color: '#d4af37' }} />
              Distribusi Capaian Murid
            </h2>
            <span className="text-xs text-slate-400">
              Berdasarkan tes terakhir
            </span>
          </div>

          {/* Desktop: donut chart + full legend */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="flex justify-center">
              <DonutChart segments={levelDist} total={chartTotal} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {levelDist.map((lv) => {
                if (lv.count === 0) return null
                const pct = ((lv.count / chartTotal) * 100).toFixed(1)
                return (
                  <div
                    key={lv.label}
                    className="rounded-2xl p-3 text-center transition-all duration-200 cursor-pointer hover:scale-[1.02]"
                    style={{
                      background: `${lv.color}12`,
                      border: `1px solid ${lv.color}30`,
                    }}
                    onClick={() => {
                      if (lv.key === 'belum') {
                        setFilterStatus('belum')
                        setFilterLevel('all')
                      } else {
                        setFilterStatus('sudah')
                        setFilterLevel(lv.key)
                      }
                    }}
                    title={`Klik untuk memfilter murid level ${lv.label}`}
                  >
                    <div className="text-xl mb-1">{lv.emoji}</div>
                    <p className="text-[11px] font-bold leading-tight" style={{ color: lv.color }}>
                      {lv.label}
                    </p>
                    <p className="text-2xl font-black mt-1" style={{ color: lv.color }}>
                      {lv.count}
                    </p>
                    <p className="text-[10px] mt-0.5 text-slate-400">
                      {pct}%
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── Filter & Student Grid ── */}
      <div className="space-y-4">
        {/* Header Title + Search Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <h2 className="section-title text-base md:text-xl flex items-center gap-2">
              <Users className="w-4 h-4 md:w-5 md:h-5" style={{ color: '#d4af37' }} />
              Daftar Murid
            </h2>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
              {totalCount}
            </span>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              id="search-students-input"
              type="text"
              placeholder="Cari nama, NISN, atau kelas…"
              className="input-field pl-10 pr-9 py-2.5 text-sm w-full"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* ── Filter Controls Bar ── */}
        <div className="card p-3.5 sm:p-4 animate-in space-y-3">
          <div className="flex items-center justify-between gap-2 border-b border-white/5 pb-2.5">
            <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wider">
              <Filter className="w-3.5 h-3.5 text-amber-400" />
              Filter &amp; Pengurutan Murid
              {activeFilterCount > 0 && (
                <span className="ml-1 px-1.5 py-0.5 rounded-full text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {activeFilterCount} aktif
                </span>
              )}
            </span>

            {isFiltered && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1 transition-colors"
                title="Bersihkan semua filter"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Filter</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {/* Filter Kelas */}
            <div>
              <label className="text-[11px] font-semibold text-slate-400 mb-1 block">
                Pilih Kelas
              </label>
              <select
                id="filter-kelas-select"
                className="input-field py-2 text-xs w-full font-medium"
                value={filterKelas}
                onChange={(e) => setFilterKelas(e.target.value)}
              >
                <option value="">Semua Kelas</option>
                {availableClasses.map((k) => (
                  <option key={k} value={k}>Kelas {k}</option>
                ))}
              </select>
            </div>

            {/* Filter Status Tes */}
            <div>
              <label className="text-[11px] font-semibold text-slate-400 mb-1 block">
                Status Tes
              </label>
              <select
                id="filter-status-select"
                className="input-field py-2 text-xs w-full font-medium"
                value={filterStatus}
                onChange={(e) => {
                  const next = e.target.value
                  setFilterStatus(next)
                  if (next === 'belum') setFilterLevel('all')
                }}
              >
                <option value="all">Semua Status</option>
                <option value="sudah">✅ Sudah Tes</option>
                <option value="belum">⏳ Belum Tes</option>
              </select>
            </div>

            {/* Filter Level Capaian */}
            <div>
              <label className="text-[11px] font-semibold text-slate-400 mb-1 block">
                Predikat Level
              </label>
              <select
                id="filter-level-select"
                disabled={filterStatus === 'belum'}
                className="input-field py-2 text-xs w-full font-medium disabled:opacity-40"
                value={filterLevel}
                onChange={(e) => setFilterLevel(e.target.value)}
              >
                <option value="all">Semua Level</option>
                <option value="mumtaz">🌟 Mumtaz (Tartil)</option>
                <option value="mahir">✅ Mahir</option>
                <option value="menengah">📈 Menengah</option>
                <option value="dasar">📚 Dasar (Cukup)</option>
                <option value="remidi">⚠️ Remidi</option>
              </select>
            </div>

            {/* Sort Order */}
            <div>
              <label className="text-[11px] font-semibold text-slate-400 mb-1 block">
                Urutkan Berdasarkan
              </label>
              <select
                id="sort-by-select"
                className="input-field py-2 text-xs w-full font-medium"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="nama_asc">Nama (A–Z)</option>
                <option value="nama_desc">Nama (Z–A)</option>
                <option value="skor_desc">Skor Tertinggi ⬇</option>
                <option value="skor_asc">Skor Terendah ⬆</option>
                <option value="terbaru">Terbaru Diuji 🕒</option>
              </select>
            </div>
          </div>

          {/* Active Filter Indicators */}
          {isFiltered && (
            <div className="flex items-center gap-1.5 flex-wrap pt-1 text-xs">
              <span className="text-slate-400 text-[11px]">Filter aktif:</span>
              {search && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700 text-[11px]">
                  Pencarian: "{search}"
                  <X className="w-3 h-3 cursor-pointer hover:text-white" onClick={() => setSearch('')} />
                </span>
              )}
              {filterKelas && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-800 text-amber-300 border border-amber-500/30 text-[11px]">
                  Kelas {filterKelas}
                  <X className="w-3 h-3 cursor-pointer hover:text-white" onClick={() => setFilterKelas('')} />
                </span>
              )}
              {filterStatus !== 'all' && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-800 text-emerald-300 border border-emerald-500/30 text-[11px]">
                  {filterStatus === 'sudah' ? '✅ Sudah Tes' : '⏳ Belum Tes'}
                  <X className="w-3 h-3 cursor-pointer hover:text-white" onClick={() => setFilterStatus('all')} />
                </span>
              )}
              {filterLevel !== 'all' && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-800 text-indigo-300 border border-indigo-500/30 text-[11px]">
                  Level: {filterLevel.toUpperCase()}
                  <X className="w-3 h-3 cursor-pointer hover:text-white" onClick={() => setFilterLevel('all')} />
                </span>
              )}
              {sortBy !== 'nama_asc' && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700 text-[11px]">
                  Urut: {sortBy}
                  <X className="w-3 h-3 cursor-pointer hover:text-white" onClick={() => setSortBy('nama_asc')} />
                </span>
              )}
            </div>
          )}
        </div>

        {/* ── Students Grid ── */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div key={idx} className="card p-5 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl skeleton flex-shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-3/4 skeleton" />
                    <div className="h-3 w-1/2 skeleton" />
                  </div>
                </div>
                <div className="h-16 w-full skeleton" />
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-8 skeleton" />
                  <div className="h-8 skeleton" />
                </div>
              </div>
            ))}
          </div>
        ) : paginatedStudents.length === 0 ? (
          <div className="card p-12 text-center space-y-3">
            <BookOpen className="w-12 h-12 mx-auto text-slate-600" />
            <p className="font-semibold text-slate-300">
              {isFiltered ? 'Tidak ada murid yang cocok dengan filter' : 'Belum ada data murid'}
            </p>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              {isFiltered
                ? 'Coba ubah kata kunci pencarian, pilih kelas lain, atau klik tombol Reset Filter di atas.'
                : 'Mulai dengan menambahkan data murid baru ke dalam sistem.'}
            </p>
            {isFiltered ? (
              <button
                type="button"
                onClick={handleResetFilters}
                className="btn-secondary inline-flex items-center gap-2 text-xs py-2 px-4 mt-2"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Bersihkan Filter</span>
              </button>
            ) : (
              <Link to="/students" className="btn-primary inline-flex items-center gap-2 mt-4 text-xs py-2 px-4">
                <Plus className="w-4 h-4" /> Tambah Murid
              </Link>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
              {paginatedStudents.map((murid) => (
                <StudentCard key={murid.id} murid={murid} lastTest={lastTests[murid.id]} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-6 pt-2">
              <p className="text-xs text-slate-400">
                Menampilkan <strong className="text-slate-200">{from}–{to}</strong> dari <strong className="text-slate-200">{totalCount}</strong> murid
                {isFiltered && ` (difilter dari ${allStudents.length} total)`}
              </p>
              <div className="flex items-center gap-2">
                <button
                  id="dashboard-prev-page-btn"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                  className="btn-secondary p-2 disabled:opacity-40"
                  title="Halaman Sebelumnya"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-sm px-2 text-slate-300 font-mono font-medium">
                  {page} / {totalPages}
                </span>
                <button
                  id="dashboard-next-page-btn"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page >= totalPages}
                  className="btn-secondary p-2 disabled:opacity-40"
                  title="Halaman Berikutnya"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
