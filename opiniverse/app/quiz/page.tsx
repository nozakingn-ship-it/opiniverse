'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { QUESTIONS, calcType, TYPES } from '@/lib/quiz'

export default function QuizPage() {
  const router = useRouter()
  const [step, setStep] = useState<'quiz' | 'result'>('quiz')
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [selected, setSelected] = useState<string | null>(null)
  const [typeName, setTypeName] = useState<keyof typeof TYPES>('Nova')

  const q = QUESTIONS[idx]
  const isLast = idx === QUESTIONS.length - 1

  function next() {
    if (!selected) return
    const newAnswers = [...answers, selected]
    if (isLast) {
      const t = calcType(newAnswers)
      setTypeName(t)
      setStep('result')
    } else {
      setAnswers(newAnswers)
      setSelected(null)
      setIdx(idx + 1)
    }
  }

  if (step === 'result') {
    const t = TYPES[typeName]
    return (
      <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <div style={{ width: '100%', maxWidth: 480 }} className="anim-fade-up">
          <div style={{ fontSize: 11, letterSpacing: '0.12em', color: 'var(--text-tertiary)', marginBottom: 32 }}>OPINIVERSE</div>

          <div style={{ border: '0.5px solid var(--border-hover)', borderRadius: 16, background: 'var(--surface)', padding: 32, marginBottom: 16 }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: t.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, color: t.color, margin: '0 auto 20px' }}>
              {t.sym}
            </div>
            <h2 className="font-display" style={{ textAlign: 'center', fontSize: 28, marginBottom: 6 }}>The {typeName}</h2>
            <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--text-tertiary)', marginBottom: 24 }}>{t.subtitle}</p>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 24, fontWeight: 300 }}>{t.desc}</p>

            <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 10, padding: '16px 20px' }}>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', letterSpacing: '0.1em', marginBottom: 12 }}>YOUR CREED — ORIGIN</div>
              {t.creed.map((c, i) => (
                <div key={i} style={{ fontSize: 13, color: 'var(--text-primary)', padding: '8px 0', borderBottom: i < t.creed.length - 1 ? '0.5px solid var(--border)' : 'none', lineHeight: 1.6, fontWeight: 300 }}>
                  "{c}"
                </div>
              ))}
            </div>
          </div>

          <button onClick={() => router.push('/map')} style={{
            width: '100%', padding: 13, background: 'var(--purple)', border: 'none', borderRadius: 8,
            color: '#fff', fontSize: 14, cursor: 'pointer', marginBottom: 10, fontFamily: 'DM Sans, sans-serif',
          }}>
            explore the universe →
          </button>
          <button onClick={() => router.push('/profile')} style={{
            width: '100%', padding: 13, background: 'transparent', border: '0.5px solid var(--border-hover)',
            borderRadius: 8, color: 'var(--text-secondary)', fontSize: 14, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif',
          }}>
            view your profile
          </button>
        </div>
      </main>
    )
  }

  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ width: '100%', maxWidth: 520 }}>
        <div style={{ fontSize: 11, letterSpacing: '0.12em', color: 'var(--text-tertiary)', marginBottom: 28 }}>OPINIVERSE</div>

        <div style={{ display: 'flex', gap: 5, marginBottom: 36 }}>
          {QUESTIONS.map((_, i) => (
            <div key={i} style={{ height: 2, flex: 1, borderRadius: 1, background: i <= idx ? 'var(--purple)' : 'var(--border)', transition: 'background 0.3s' }} />
          ))}
        </div>

        <h2 className="font-display anim-fade-up" style={{ fontSize: 24, marginBottom: 8, fontWeight: 400, lineHeight: 1.4 }} key={idx}>
          {q.q}
        </h2>
        {q.sub && <p style={{ fontSize: 13, color: 'var(--text-tertiary)', marginBottom: 24 }}>{q.sub}</p>}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
          {q.choices.map(c => {
            const isSel = selected === c.val
            return (
              <button key={c.val} onClick={() => setSelected(c.val)} style={{
                padding: '14px 18px', borderRadius: 10, textAlign: 'left', cursor: 'pointer',
                border: isSel ? '0.5px solid var(--purple)' : '0.5px solid var(--border)',
                background: isSel ? 'rgba(127,119,221,0.12)' : 'var(--surface)',
                color: isSel ? 'var(--purple-light)' : 'var(--text-primary)',
                fontSize: 14, fontFamily: 'DM Sans, sans-serif', fontWeight: 300,
                transition: 'all 0.15s',
              }}>
                {c.label}
              </button>
            )
          })}
        </div>

        <button onClick={next} disabled={!selected} style={{
          padding: '12px 28px', background: selected ? 'var(--purple)' : 'var(--surface)',
          border: 'none', borderRadius: 8, color: selected ? '#fff' : 'var(--text-tertiary)',
          fontSize: 14, cursor: selected ? 'pointer' : 'not-allowed',
          fontFamily: 'DM Sans, sans-serif', transition: 'all 0.2s',
        }}>
          {isLast ? 'see your type ✦' : 'next →'}
        </button>
      </div>
    </main>
  )
}
