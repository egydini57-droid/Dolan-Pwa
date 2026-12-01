import { useMemo, useState } from 'react'
import './App.css'

const KELAS = ['X IPA 1', 'X IPA 2', 'XI IPA 1', 'XI IPA 2', 'XII IPA 1', 'XII IPA 2']

const BAB = [
  { id: 1, nama: 'Bab 1 · Matriks', bank: 24 },
  { id: 2, nama: 'Bab 2 · Transformasi geometri', bank: 18 },
  { id: 3, nama: 'Bab 3 · Barisan dan deret', bank: 32 },
  { id: 4, nama: 'Bab 4 · Limit fungsi', bank: 20 },
  { id: 5, nama: 'Bab 5 · Turunan', bank: 28 },
]

const TEMPLATES = [
  {
    id: 'speed-clash',
    nama: 'Speed Clash',
    badge: 'MVP',
    tone: 'mvp',
    desc: 'Tercepat menjawab benar dapat poin terbanyak. Buzzer di HP siswa.',
    meta: 'C1–C2 · individu',
  },
  {
    id: 'territory-grid',
    nama: 'Territory Grid',
    badge: 'Bonus',
    tone: 'bonus',
    desc: 'Tim merebut petak papan di smartboard. Petak sulit bernilai lebih tinggi.',
    meta: 'C2–C3 · tim',
  },
  {
    id: 'coin-wager',
    nama: 'Coin Wager',
    badge: 'Semester depan',
    tone: 'soon',
    desc: 'Siswa mempertaruhkan koin sesuai keyakinan sebelum jawaban dibuka.',
    meta: 'C4–C5 · metakognisi',
    disabled: true,
  },
]

const MODES = [
  { id: 'latihan', label: 'Latihan · semua siswa main sampai akhir' },
  { id: 'arena', label: 'Arena · eliminasi + revival' },
]

function buatKode() {
  const huruf = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let kode = ''
  for (let i = 0; i < 6; i++) kode += huruf[Math.floor(Math.random() * huruf.length)]
  return kode
}

/* ---------- Halaman: Bank soal ---------- */
function BankSoal({ onBuat }) {
  return (
    <main className="page">
      <h1 className="title">Bank soal</h1>
      <section className="card">
        <h2 className="card-title">Daftar bab tersedia</h2>
        <ul className="bank-list">
          {BAB.map((b) => (
            <li key={b.id} className="bank-item">
              <span>{b.nama}</span>
              <span className="bank-count">{b.bank} soal</span>
            </li>
          ))}
        </ul>
      </section>
      <button className="btn btn-primary" onClick={onBuat}>
        + Buat sesi game
      </button>
    </main>
  )
}

/* ---------- Layar smartboard ---------- */
function Smartboard({ sesi, onTutup }) {
  const [mulai, setMulai] = useState(false)

  return (
    <div className="smartboard" role="dialog" aria-modal="true">
      <div className="smartboard-inner">
        <p className="sb-label">Smartboard · {sesi.template}</p>
        <h2 className="sb-title">{sesi.kelas} — {sesi.bab}</h2>

        <div className="sb-code-wrap">
          <span className="sb-code-label">Kode sesi untuk siswa</span>
          <span className="sb-code">{sesi.kode}</span>
        </div>

        <div className="sb-info">
          <div>
            <strong>{sesi.jumlah}</strong>
            <span>soal</span>
          </div>
          <div>
            <strong>{sesi.mode}</strong>
            <span>mode</span>
          </div>
        </div>

        <p className="sb-status">
          {mulai ? 'Permainan dimulai! Siswa sudah bisa menjawab.' : 'Menunggu siswa bergabung…'}
        </p>

        <div className="sb-actions">
          <button className="btn btn-cta" onClick={() => setMulai(true)} disabled={mulai}>
            {mulai ? 'Sedang berjalan' : 'Mulai permainan'}
          </button>
          <button className="btn btn-ghost-light" onClick={onTutup}>
            Tutup smartboard
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------- Halaman: Buat sesi game ---------- */
function BuatSesi({ onKembali }) {
  const [kelas, setKelas] = useState('XI IPA 2')
  const [babId, setBabId] = useState(3)
  const [jumlah, setJumlah] = useState('10')
  const [templateId, setTemplateId] = useState('speed-clash')
  const [modeId, setModeId] = useState('latihan')
  const [sesi, setSesi] = useState(null)

  const bab = useMemo(() => BAB.find((b) => b.id === babId), [babId])
  const template = TEMPLATES.find((t) => t.id === templateId)
  const mode = MODES.find((m) => m.id === modeId)
  const jumlahAngka = Number(jumlah) || 0

  const babPendek = bab.nama.split(' · ')[0]
  const modePendek = mode.label.split(' · ')[0]

  const ubahBab = (e) => {
    const baru = Number(e.target.value)
    setBabId(baru)
    const maks = BAB.find((b) => b.id === baru).bank
    if (jumlahAngka > maks) setJumlah(String(maks))
  }

  const ubahJumlah = (e) => {
    const nilai = e.target.value.replace(/\D/g, '')
    setJumlah(nilai)
  }

  const rapikanJumlah = () => {
    let n = Number(jumlah) || 1
    if (n < 1) n = 1
    if (n > bab.bank) n = bab.bank
    setJumlah(String(n))
  }

  const tampilkan = () => {
    rapikanJumlah()
    const n = Math.min(Math.max(Number(jumlah) || 1, 1), bab.bank)
    setSesi({
      kelas,
      bab: bab.nama,
      jumlah: n,
      template: template.nama,
      mode: modePendek,
      kode: buatKode(),
    })
  }

  return (
    <main className="page">
      <button className="back-link" onClick={onKembali}>
        ← Kembali ke bank soal
      </button>
      <h1 className="title">Buat sesi game</h1>

      {/* 1 · Pilih materi */}
      <section className="card">
        <h2 className="card-title">1 · Pilih materi</h2>
        <div className="grid-3">
          <label className="field">
            <span className="field-label">Kelas</span>
            <select value={kelas} onChange={(e) => setKelas(e.target.value)}>
              {KELAS.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span className="field-label">Bab</span>
            <select value={babId} onChange={ubahBab}>
              {BAB.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.nama}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span className="field-label">
              Jumlah soal <em>(maks. {bab.bank})</em>
            </span>
            <input
              type="text"
              inputMode="numeric"
              value={jumlah}
              onChange={ubahJumlah}
              onBlur={rapikanJumlah}
            />
          </label>
        </div>
      </section>

      {/* 2 · Pilih template */}
      <section className="card">
        <h2 className="card-title">2 · Pilih template game</h2>
        <div className="grid-3">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`template ${templateId === t.id ? 'selected' : ''}`}
              disabled={t.disabled}
              onClick={() => setTemplateId(t.id)}
            >
              <div className="template-head">
                <span className="template-name">{t.nama}</span>
                <span className={`badge badge-${t.tone}`}>{t.badge}</span>
              </div>
              <p className="template-desc">{t.desc}</p>
              <span className="template-meta">{t.meta}</span>
            </button>
          ))}
        </div>
      </section>

      {/* 3 · Mode permainan */}
      <section className="card">
        <h2 className="card-title">3 · Mode permainan</h2>
        <div className="chips">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`chip ${modeId === m.id ? 'active' : ''}`}
              onClick={() => setModeId(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </section>

      {/* Bar ringkasan */}
      <section className="summary">
        <p>
          Siap: <strong>{template.nama} · mode {modePendek} · {jumlahAngka || 0} soal {babPendek}</strong>
        </p>
        <button className="btn btn-cta" onClick={tampilkan}>
          Tampilkan di smartboard
        </button>
      </section>

      {sesi && <Smartboard sesi={sesi} onTutup={() => setSesi(null)} />}
    </main>
  )
}

/* ---------- Root ---------- */
export default function App() {
  const [halaman, setHalaman] = useState('buat')

  return halaman === 'buat' ? (
    <BuatSesi onKembali={() => setHalaman('bank')} />
  ) : (
    <BankSoal onBuat={() => setHalaman('buat')} />
  )
}