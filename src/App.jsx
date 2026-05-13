const instructions = [
  {
    title: 'Install the APK',
    details: [
      'If Play Protect blocks it and “Install anyway” is not visible:',
      'Open Play Store → Profile → Play Protect',
      'Turn OFF “Scan apps with Play Protect” (temporarily)',
      'Then install the APK again',
    ],
  },
  {
    title: 'Open the app',
    details: [],
  },
  {
    title: 'Add your LeetCode username',
    details: ['Only username is required'],
  },
  {
    title: 'Enable Accessibility',
    details: [
      'Go to Accessibility → CodeBeforeScroll → ON',
      'If you are not able to enable it:',
      'Go to Settings → Apps → CodeBeforeScroll',
      'Tap ⋮ (3 dot)',
      'Enable “Allow restricted settings”',
      'Then try again',
    ],
  },
  {
    title: 'Test the app',
    details: ['Open any app (Instagram, WhatsApp, YouTube)', 'You will see that it is locked'],
  },
];

const features = [
  { title: 'Stay focused', label: 'Block social apps until you solve a challenge' },
  { title: 'Quick setup', label: 'Install, login, enable accessibility and go' },
  { title: 'Safe & private', label: 'No personal data collected' },
];

const heroScreens = [
  '/assets/images/screenshot-2.jpeg',
  '/assets/images/screenshot-1.jpeg',
  '/assets/images/screenshot-3.jpeg',
];

function App() {
  return (
    <div className="page-shell">
      <header className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">Focus with CodeBeforeScroll</span>
          <h1>Block distractions until you solve a LeetCode problem.</h1>
          <p>
            Install the APK, add your username, and enable accessibility to lock apps like Instagram,
            YouTube and WhatsApp instantly.
          </p>
          <div className="hero-actions">
            <a className="download-button" href="/app-release.apk" download>
              Download APK
            </a>
            <a className="secondary-link" href="#instructions">
              View Instructions
            </a>
          </div>
        </div>
        <div className="hero-image-stack">
          {heroScreens.map((src, index) => (
            <div key={src} className={`hero-card hero-card-${index + 1}`}>
              <img src={src} alt={`CodeBeforeScroll screenshot ${index + 1}`} />
            </div>
          ))}
        </div>
      </header>

      <section className="section-overview">
        <div className="section-heading">
          <span>Designed for better focus</span>
          <h2>Install quickly and stay productive.</h2>
        </div>
        <div className="feature-grid">
          {features.map((item) => (
            <article key={item.title} className="feature-card">
              <h3>{item.title}</h3>
              <p>{item.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="instructions" className="instructions-panel">
        <div className="section-heading">
          <span>Download & Install</span>
          <h2>How to install and set up the app</h2>
        </div>
        <div className="instructions-grid">
          <div className="instructions-card">
            <p className="instructions-note">
              This app helps you stay focused by blocking apps like Instagram, YouTube, and WhatsApp
              until you solve a LeetCode problem.
            </p>
            <ol>
              {instructions.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  {item.details.length > 0 && (
                    <ul>
                      {item.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
            <p className="safety-note">
              Note: This app is safe and does not harm your device. It requires extra permissions
              only to detect and block selected apps for productivity purposes. No personal data is
              collected. Once the app is published on the Play Store, you will not face these
              permission warnings as frequently.
            </p>
          </div>
          <div className="download-panel">
            <div className="download-card">
              <span>Ready to install</span>
              <h3>CodeBeforeScroll APK</h3>
              <p>Download the Android installer and follow the quick setup guidance.</p>
              <a className="download-button full-width" href="/app-release.apk" download>
                Download APK
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer-bar">
        <p>© 2026 CodeBeforeScroll. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
