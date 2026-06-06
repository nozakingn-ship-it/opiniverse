'use client'
import { useRouter } from 'next/navigation'

export default function GuidelinesPage() {
  const router = useRouter()
  return (
    <main style={{ minHeight: '100vh' }}>
      <div style={{ maxWidth: 580, margin: '0 auto', padding: '32px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 36 }}>
          <button onClick={() => router.back()} style={{ background: 'none', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer', fontSize: 20 }}>←</button>
          <span style={{ fontSize: 15, fontWeight: 500 }}>community guidelines</span>
        </div>

        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.9, marginBottom: 36, fontWeight: 300 }}>
          Opiniverse is a platform for thought — not a platform for action. We believe there is no single correct opinion, only the answer your life led you to. These guidelines protect that space.
        </p>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 16, fontWeight: 500, marginBottom: 16 }}>what is prohibited</h2>
          <div style={{ border: '0.5px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
            {[
              { icon: '⊗', title: 'Targeting individuals', desc: 'Personal attacks, doxxing, or harassment of specific people are never permitted.' },
              { icon: '⊗', title: 'Operational incitement', desc: 'Sharing specific instructions for illegal acts. Discussing ideas is not the same as planning actions.' },
              { icon: '⊗', title: 'Child exploitation', desc: 'Any sexual content involving minors results in an immediate and permanent ban.' },
            ].map((r, i, arr) => (
              <div key={r.title} style={{ display: 'flex', gap: 14, padding: '16px 18px', borderBottom: i < arr.length-1 ? '0.5px solid var(--border)' : 'none', background: 'var(--surface)' }}>
                <span style={{ color: '#E24B4A', fontSize: 16, flexShrink: 0, marginTop: 1 }}>{r.icon}</span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>{r.title}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7, fontWeight: 300 }}>{r.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 16, fontWeight: 500, marginBottom: 16 }}>what is protected</h2>
          <div style={{ background: 'var(--surface)', borderRadius: 12, padding: '8px 18px' }}>
            {[
              'Opinions on any political system, including extreme ones',
              'Religious and anti-religious views',
              'Controversial ethical positions',
              'Minority and majority viewpoints equally',
              'Criticism of Opiniverse itself',
            ].map(item => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '0.5px solid var(--border)', fontSize: 13, color: 'var(--text-secondary)', fontWeight: 300 }}>
                <span style={{ color: '#1D9E75', fontSize: 14 }}>✓</span>
                {item}
              </div>
            ))}
            <div style={{ height: 8 }} />
          </div>
        </section>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>how moderation works</h2>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.9, marginBottom: 12, fontWeight: 300 }}>
            Opiniverse operators are platform providers, not thought arbiters. All moderation actions are logged publicly. When content is removed, the reason is published. Users may dispute any removal.
          </p>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.9, fontWeight: 300 }}>
            Gray-area cases are handled by a community jury of randomly selected users — operators only execute the verdict, never decide it alone.
          </p>
        </section>

        <div style={{ padding: 16, background: 'var(--surface)', borderRadius: 10, border: '0.5px solid var(--border)', fontSize: 12, color: 'var(--text-tertiary)', lineHeight: 1.8 }}>
          Opiniverse is a venue for expression. Content posted by users reflects the views of those users alone. By participating you accept full responsibility for your own posts. Opiniverse operators are not liable for user-generated content under applicable platform liability laws.
        </div>
      </div>
    </main>
  )
}
