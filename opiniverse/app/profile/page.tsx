'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const CREED_ITEMS = [
  'Truth is found in collision, not consensus.',
  'The self is not fixed — it is a direction.',
  'To clash is to respect the other enough to disagree.',
]

export default function ProfilePage() {
  const router = useRouter()
  const [creed, setCreed] = useState(CREED_ITEMS)
  const [adding, setAdding] = useState(false)
  const [newEntry, setNewEntry] = useState('')

  function addEntry() {
    if (newEntry.trim()) {
      setCreed([...creed, newEntry.trim()])
      setNewEntry('')
      setAdding(false)
    }
  }

  const levelPct = Math.round((creed.length / 30) * 100)

  return (
    <main style={{ minHeight: '100vh' }}>
      <div style={{ maxWidth: 560, margin: '0 auto', padding: '24px 20px' }}>
        {/* Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
          <button onClick={() => router.push('/map')} style={{ background: 'none', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer', fontSize: 20 }}>←</button>
          <span style={{ fontSize: 15, fontWeight: 500 }}>your profile</span>
        </div>

        {/* Hero */}
        <div style={{ border: '0.5px solid var(--border)', borderRadius: 16, background: 'var(--surface)', padding: 24, marginBottom: 16, textAlign: 'center' }}>
          <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#412402', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, color: '#EF9F27', margin: '0 auto 12px' }}>✦</div>
          <div style={{ fontSize: 17, fontWeight: 500, marginBottom: 4 }}>@thenovaone</div>
          <div style={{ fontSize: 13, color: 'var(--purple-light)', marginBottom: 20 }}>The Nova — supernova</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
            {[['2', 'planets joined'], ['1', 'clashes entered'], [creed.length.toString(), 'creed entries']].map(([v, l]) => (
              <div key={l} style={{ background: 'rgba(255,255,255,.04)', borderRadius: 8, padding: 12 }}>
                <div style={{ fontSize: 20, fontWeight: 500 }}>{v}</div>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 3 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Creed level */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: 'var(--text-tertiary)', letterSpacing: '0.1em', marginBottom: 10 }}>CREED LEVEL</div>
          <div style={{ border: '0.5px solid var(--border)', borderRadius: 10, padding: '14px 16px', background: 'var(--surface)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 14, fontWeight: 500 }}>level 2 — initiate</span>
              <span style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>{creed.length} / 30 entries</span>
            </div>
            <div style={{ height: 3, background: 'var(--border)', borderRadius: 2, overflow: 'hidden' }}>
              <div style={{ height: '100%', background: 'var(--purple)', width: `${levelPct}%`, transition: 'width 0.4s', borderRadius: 2 }} />
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 8 }}>reach level 3 to unlock clash participation</div>
          </div>
        </div>

        {/* Creed editor */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: 'var(--text-tertiary)', letterSpacing: '0.1em', marginBottom: 10 }}>YOUR CREED</div>
          <div style={{ border: '0.5px solid var(--border)', borderRadius: 10, background: 'var(--surface)', padding: '4px 16px' }}>
            {creed.map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '11px 0', borderBottom: i < creed.length - 1 ? '0.5px solid var(--border)' : 'none' }}>
                <span style={{ fontSize: 12, color: 'var(--text-tertiary)', flexShrink: 0, paddingTop: 2 }}>{String(i+1).padStart(2,'0')}</span>
                <span style={{ fontSize: 13, color: 'var(--text-primary)', flex: 1, lineHeight: 1.6, fontWeight: 300 }}>{c}</span>
                <button onClick={() => setCreed(creed.filter((_,j) => j!==i))} style={{ background: 'none', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer', fontSize: 14, flexShrink: 0 }}>✕</button>
              </div>
            ))}
          </div>

          {adding ? (
            <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
              <input
                autoFocus
                value={newEntry}
                onChange={e => setNewEntry(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addEntry()}
                placeholder="write your belief..."
                style={{ flex: 1, padding: '10px 12px', background: 'var(--surface)', border: '0.5px solid var(--purple)', borderRadius: 8, color: 'var(--text-primary)', fontSize: 13, fontFamily: 'DM Sans, sans-serif', outline: 'none' }}
              />
              <button onClick={addEntry} style={{ padding: '10px 16px', background: 'var(--purple)', border: 'none', borderRadius: 8, color: '#fff', cursor: 'pointer', fontSize: 13 }}>add</button>
              <button onClick={() => setAdding(false)} style={{ padding: '10px 12px', background: 'none', border: '0.5px solid var(--border)', borderRadius: 8, color: 'var(--text-tertiary)', cursor: 'pointer' }}>✕</button>
            </div>
          ) : (
            <button onClick={() => setAdding(true)} style={{ marginTop: 10, width: '100%', padding: 11, border: '0.5px dashed var(--border-hover)', borderRadius: 10, background: 'transparent', color: 'var(--text-tertiary)', fontSize: 13, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif' }}>
              + add a creed entry
            </button>
          )}
        </div>

        {/* Planets */}
        <div>
          <div style={{ fontSize: 11, color: 'var(--text-tertiary)', letterSpacing: '0.1em', marginBottom: 10 }}>PLANETS IN ORBIT</div>
          {[['#7F77DD', 'Utilitarian Core', '4,821 members', 'utilitarian-core'], ['#D85A30', 'Existential Front', '3,901 members', 'existential-front']].map(([color, name, members, id]) => (
            <div key={id} onClick={() => router.push(`/planet/${id}`)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', border: '0.5px solid var(--border)', borderRadius: 10, background: 'var(--surface)', cursor: 'pointer', marginBottom: 8, transition: 'background 0.15s' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--surface-hover)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'var(--surface)')}
            >
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: color, flexShrink: 0 }} />
              <span style={{ fontSize: 13, fontWeight: 500, flex: 1 }}>{name}</span>
              <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{members}</span>
              <span style={{ fontSize: 14, color: 'var(--text-tertiary)' }}>›</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
