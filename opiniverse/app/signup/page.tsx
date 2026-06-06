'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '11px 14px',
  background: 'var(--surface)', color: 'var(--text-primary)',
  border: '0.5px solid var(--border-hover)', borderRadius: 8,
  fontSize: 14, marginBottom: 14, fontFamily: 'DM Sans, sans-serif',
  outline: 'none', fontWeight: 300,
}

export default function SignupPage() {
  const router = useRouter()
  const [mode, setMode] = useState<'signup' | 'login'>('signup')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    router.push('/quiz')
  }

  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ width: '100%', maxWidth: 400 }} className="anim-fade-up">
        <Link href="/" style={{ fontSize: 11, color: 'var(--text-tertiary)', letterSpacing: '0.12em', textDecoration: 'none', display: 'block', marginBottom: 40 }}>
          ← OPINIVERSE
        </Link>

        <h1 className="font-display" style={{ fontSize: 28, marginBottom: 6, fontWeight: 400 }}>
          {mode === 'signup' ? 'Join the universe' : 'Welcome back'}
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 32, lineHeight: 1.7, fontWeight: 300 }}>
          {mode === 'signup'
            ? 'Create an account to map your beliefs and clash with others.'
            : 'Sign in to continue your creed.'}
        </p>

        <form onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <>
              <label style={{ fontSize: 12, color: 'var(--text-tertiary)', display: 'block', marginBottom: 6 }}>Username</label>
              <input style={inputStyle} type="text" placeholder="e.g. thenovaone" required />
            </>
          )}
          <label style={{ fontSize: 12, color: 'var(--text-tertiary)', display: 'block', marginBottom: 6 }}>Email</label>
          <input style={inputStyle} type="email" placeholder="you@example.com" required />
          <label style={{ fontSize: 12, color: 'var(--text-tertiary)', display: 'block', marginBottom: 6 }}>Password</label>
          <input style={inputStyle} type="password" placeholder="••••••••" required />

          <button type="submit" disabled={loading} style={{
            width: '100%', padding: '12px', background: loading ? 'var(--purple-dark)' : 'var(--purple)',
            border: 'none', borderRadius: 8, color: '#fff', fontSize: 14, cursor: 'pointer',
            marginBottom: 16, fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.02em',
            transition: 'background 0.2s',
          }}>
            {loading ? '...' : mode === 'signup' ? 'create account & discover your type' : 'sign in'}
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '16px 0' }}>
          <hr style={{ flex: 1, border: 'none', borderTop: '0.5px solid var(--border)' }} />
          <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>or</span>
          <hr style={{ flex: 1, border: 'none', borderTop: '0.5px solid var(--border)' }} />
        </div>

        <p style={{ fontSize: 13, color: 'var(--text-tertiary)', textAlign: 'center' }}>
          {mode === 'signup' ? 'Already have an account? ' : 'No account yet? '}
          <button onClick={() => setMode(mode === 'signup' ? 'login' : 'signup')}
            style={{ background: 'none', border: 'none', color: 'var(--purple-light)', cursor: 'pointer', fontSize: 13 }}>
            {mode === 'signup' ? 'sign in' : 'create one'}
          </button>
        </p>

        <div style={{ marginTop: 24, padding: 14, background: 'var(--surface)', borderRadius: 8, border: '0.5px solid var(--border)' }}>
          <p style={{ fontSize: 12, color: 'var(--text-tertiary)', lineHeight: 1.7 }}>
            By joining you agree that Opiniverse is a platform for thought, not action. You are responsible for what you post.{' '}
            <Link href="/guidelines" style={{ color: 'var(--purple-light)', textDecoration: 'none' }}>Read our guidelines →</Link>
          </p>
        </div>
      </div>
    </main>
  )
}
