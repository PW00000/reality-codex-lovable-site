const modules = [
  ['Module 1–2', 'Awakening + Seven Keys', 'Break the illusion. Learn the governing laws: Mentalism, Correspondence, Vibration, Polarity, Rhythm, Cause & Effect, Gender.'],
  ['Module 3–5', 'Architecture + Assumption + States', 'Rebuild belief structures, master the Law of Assumption, and stabilize identity-level states that produce results.'],
  ['Module 6–9', 'Emerald Method + Inner Speech + Emotion + Imagination', 'Install the core protocol: Clarify → Embody → Impress → Release → Receive. Add SATS, revision, and scene design.'],
  ['Module 10–14', 'Application + Mastery', 'Apply to love, wealth, health, purpose, and codify a daily practice that keeps transformation compounding.']
];

const faqs = [
  ['Is this religious?', 'No. It is a practical training in consciousness principles inspired by Hermetic philosophy and Neville Goddard.'],
  ['How quickly can I see results?', 'Some shifts happen in days; deeper patterns usually move over weeks through consistent practice.'],
  ['How much content is included?', '14 modules, 55+ lessons, worksheets, and practical trackers (from the Reality Codex materials).'],
  ['Do I get lifetime access?', 'Yes — this page is structured for lifetime-access positioning. Adjust in checkout terms if needed.']
];

export default function App() {
  return (
    <div className="page">
      <header className="hero section">
        <p className="eyebrow">INSIGHTS ACADEMY · THE REALITY CODEX</p>
        <h1>The complete initiatory framework for conscious reality creation.</h1>
        <p className="lead">
          Not scattered techniques. A full system across 14 modules — designed to move you from theory to measurable
          transformation in identity, outcomes, and daily state.
        </p>
        <div className="heroCtas">
          <a className="btn primary" href="#cta">Claim Access</a>
          <a className="btn ghost" href="#curriculum">See Curriculum</a>
        </div>
        <div className="videoPlaceholder card">
          <strong>VSL / Hero Video Placeholder</strong>
          <p>Embed your sales video here (YouTube/Vimeo/Drive iframe).</p>
        </div>
      </header>

      <section id="curriculum" className="section">
        <h2>Curriculum Overview</h2>
        <p className="muted">Built from the existing Reality Codex scripts, outline, and VSL assets.</p>
        <div className="grid">
          {modules.map(([k, t, d]) => (
            <article className="card" key={k}>
              <p className="kicker">{k}</p>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section split">
        <div>
          <h2>Who this is for</h2>
          <ul>
            <li>People who consumed manifestation content but never had a full operating system.</li>
            <li>Creators, founders, and seekers who want practical inner-work with clear structure.</li>
            <li>Students ready to apply daily protocols instead of collecting more inspiration.</li>
          </ul>
        </div>
        <div>
          <h2>Who this is not for</h2>
          <ul>
            <li>Anyone looking for instant results without disciplined practice.</li>
            <li>People who want motivational entertainment over implementation.</li>
            <li>Those unwilling to track, reflect, and revise consistently.</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h2>Outcomes / Transformation</h2>
        <div className="grid three">
          <article className="card"><h3>Identity Shift</h3><p>Move from reacting to circumstances to operating as first cause.</p></article>
          <article className="card"><h3>Method Mastery</h3><p>Use repeatable practices: mental diet, SATS, revision, inner speech, state maintenance.</p></article>
          <article className="card"><h3>Life Application</h3><p>Apply directly to relationships, wealth, health, and purpose with module-specific frameworks.</p></article>
        </div>
      </section>

      <section className="section">
        <h2>Google Drive Asset Blocks</h2>
        <div className="grid three">
          <article className="card">
            <h3>Course Master Folder</h3>
            <p>Use as source for downloadable assets and references.</p>
            <a href="https://drive.google.com/drive/folders/1RXP3a1Fr0_9g9KBhzPEW9i34TSUF58op" target="_blank">Open Drive Folder</a>
          </article>
          <article className="card">
            <h3>Scripts Folder</h3>
            <p>Production scripts referenced in SOP docs.</p>
            <a href="https://drive.google.com/drive/folders/1J92SEWdrd_4YtGLWD4j_vlFD6fWt7ftR" target="_blank">Open Scripts Folder</a>
          </article>
          <article className="card">
            <h3>Video Embed Slot</h3>
            <p>Replace with iframe block for VSL, testimonials, or module previews.</p>
            <div className="embedStub">&lt;iframe src="https://drive.google.com/file/d/FILE_ID/preview" /&gt;</div>
          </article>
        </div>
      </section>

      <section className="section">
        <h2>FAQ</h2>
        <div className="faqList">
          {faqs.map(([q, a]) => (
            <details className="card" key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="cta" className="section cta card">
        <p className="eyebrow">LIMITED LAUNCH POSITIONING</p>
        <h2>Enter the Reality Codex</h2>
        <p>One clear next step. One complete framework. Lifetime access positioning with premium offer architecture.</p>
        <div className="heroCtas">
          <a className="btn primary" href="#">Break the Seal — Enroll Now</a>
          <a className="btn ghost" href="#">Book a Clarity Call</a>
        </div>
      </section>

      <footer className="section footer">
        <p>© 2026 Insights Academy · The Reality Codex</p>
      </footer>
    </div>
  );
}
