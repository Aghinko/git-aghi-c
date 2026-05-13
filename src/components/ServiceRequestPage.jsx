import { useState } from 'react';

const styles = {
  header: {
    background: 'var(--blue-dark)',
    color: 'var(--white)',
    padding: '1.25rem 2rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  h1: { fontSize: '1.25rem', fontWeight: 600, letterSpacing: '0.01em' },
  hero: {
    background: 'linear-gradient(135deg, var(--blue-dark) 0%, var(--blue-mid) 100%)',
    color: 'var(--white)',
    textAlign: 'center',
    padding: '3.5rem 1.5rem 4rem',
  },
  heroH2: { fontSize: '2rem', fontWeight: 700, marginBottom: '0.75rem' },
  heroP: { fontSize: '1.05rem', opacity: 0.85, maxWidth: 520, margin: '0 auto' },
  main: { maxWidth: 700, margin: '-2rem auto 3rem', padding: '0 1rem' },
  card: {
    background: 'var(--white)',
    borderRadius: 12,
    boxShadow: '0 4px 24px rgba(37,99,235,0.10)',
    padding: '2rem 2.25rem',
  },
  cardH3: {
    fontSize: '1.1rem',
    fontWeight: 600,
    color: 'var(--blue-dark)',
    marginBottom: '1.5rem',
    paddingBottom: '0.75rem',
    borderBottom: '2px solid var(--border)',
  },
  formGroup: { marginBottom: '1.25rem' },
  label: {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: 500,
    color: 'var(--text-main)',
    marginBottom: '0.4rem',
  },
  input: {
    width: '100%',
    padding: '0.6rem 0.9rem',
    border: '1.5px solid var(--border)',
    borderRadius: 7,
    fontSize: '0.95rem',
    color: 'var(--text-main)',
    background: 'var(--white)',
    outline: 'none',
  },
  radioGroup: { display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.25rem' },
  radioLabel: { display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 400, cursor: 'pointer', fontSize: '0.875rem' },
  btn: {
    display: 'block',
    marginTop: '0.75rem',
    padding: '0.7rem 2rem',
    background: 'var(--blue-mid)',
    color: 'var(--white)',
    border: 'none',
    borderRadius: 8,
    fontSize: '1rem',
    fontWeight: 600,
    cursor: 'pointer',
    width: '100%',
  },
  success: { textAlign: 'center', padding: '1.5rem 0 0.5rem' },
  successH4: { color: 'var(--blue-dark)', fontSize: '1.1rem', marginBottom: '0.3rem' },
  successP: { color: 'var(--text-soft)', fontSize: '0.9rem' },
  footer: { textAlign: 'center', padding: '1.5rem', color: 'var(--text-soft)', fontSize: '0.82rem' },
};

export default function ServiceRequestPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <header style={styles.header}>
        <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round"
            d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"/>
        </svg>
        <h1 style={styles.h1}>IT Service Management</h1>
      </header>

      <section style={styles.hero}>
        <h2 style={styles.heroH2}>How can we help you today?</h2>
        <p style={styles.heroP}>Submit a request and our IT team will get back to you as quickly as possible.</p>
      </section>

      <main style={styles.main}>
        <div style={styles.card}>
          <h3 style={styles.cardH3}>New Service Request</h3>

          {submitted ? (
            <div style={styles.success}>
              <svg width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="var(--blue-mid)" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <h4 style={styles.successH4}>Request submitted!</h4>
              <p style={styles.successP}>We'll be in touch shortly. Typical response time is under 2 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={styles.formGroup}>
                <label style={styles.label} htmlFor="name">Your full name</label>
                <input style={styles.input} type="text" id="name" placeholder="e.g. John Smith" required />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label} htmlFor="email">Work email</label>
                <input style={styles.input} type="email" id="email" placeholder="you@company.com" required />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label} htmlFor="category">What type of issue is this?</label>
                <select style={styles.input} id="category" required defaultValue="">
                  <option value="" disabled>Select a category…</option>
                  <option>Hardware problem</option>
                  <option>Software / application</option>
                  <option>Network or internet</option>
                  <option>Account or access</option>
                  <option>Other</option>
                </select>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>How urgent is this?</label>
                <div style={styles.radioGroup}>
                  <label style={styles.radioLabel}>
                    <input type="radio" name="urgency" value="low" /> Low — can wait a few days
                  </label>
                  <label style={styles.radioLabel}>
                    <input type="radio" name="urgency" value="medium" defaultChecked /> Medium — needed within today
                  </label>
                  <label style={styles.radioLabel}>
                    <input type="radio" name="urgency" value="high" /> High — blocking my work right now
                  </label>
                </div>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label} htmlFor="description">Briefly describe the problem</label>
                <textarea
                  style={{ ...styles.input, resize: 'vertical', minHeight: 90 }}
                  id="description"
                  placeholder="What happened? What did you expect?"
                  required
                />
              </div>

              <button type="submit" style={styles.btn}>Submit Request</button>
            </form>
          )}
        </div>
      </main>

      <footer style={styles.footer}>IT Service Desk &mdash; Available Mon–Fri, 8am–6pm</footer>
    </>
  );
}
