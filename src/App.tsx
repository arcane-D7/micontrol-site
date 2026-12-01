import { useSyncExternalStore } from "react";

const FEATURES: { icon: string; title: string; body: string; color: string }[] = [
  {
    icon: "🌀",
    title: "Fan curves",
    body: "Custom fan curves per sensor with hysteresis, so your laptop stays quiet when it can and cool when it matters.",
    color: "var(--cat-fan)",
  },
  {
    icon: "🔋",
    title: "Battery charge thresholds",
    body: "Set charge limits to protect the battery from sitting at 100% all day, and watch health, cycle count and live charge rate.",
    color: "var(--cat-battery)",
  },
  {
    icon: "🖥️",
    title: "Display brightness & HDR",
    body: "Fine-grained brightness control beyond the OS slider, plus HDR toggle and calibration on supported panels.",
    color: "var(--cat-display)",
  },
  {
    icon: "🔊",
    title: "Audio",
    body: "Per-output volume and device management without digging through Windows settings.",
    color: "var(--cat-perf)",
  },
  {
    icon: "⌨️",
    title: "Keyboard backlight",
    body: "Adjust or disable the keyboard backlight timeout and level directly from the tray.",
    color: "var(--cat-touchpad)",
  },
  {
    icon: "🖱️",
    title: "Touchpad",
    body: "Tune touchpad behaviour the vendor utility never exposed.",
    color: "var(--cat-touchpad)",
  },
  {
    icon: "🧠",
    title: "EC RAM access",
    body: "Read and write embedded-controller memory through a signed-driver proxy service, with every access logged.",
    color: "var(--accent)",
  },
  {
    icon: "🛠️",
    title: "Driver management",
    body: "Inspect and manage the Xiaomi driver stack, including a clean-room replacement for the stock IoT service.",
    color: "var(--info)",
  },
  {
    icon: "📊",
    title: "System info",
    body: "CPU, GPU, memory and battery telemetry in one overview, with performance modes: Silence, Balance, Turbo.",
    color: "var(--cat-perf)",
  },
  {
    icon: "🤖",
    title: "AI advisor",
    body: "Optional AI analysis with your choice of OpenAI or a local Ollama model. Off by default, and your data stays yours.",
    color: "var(--accent)",
  },
  {
    icon: "🔒",
    title: "Privacy-first",
    body: "No telemetry, no accounts, no phoning home. The AI advisor is the only optional network feature, and you point it where you want.",
    color: "var(--success)",
  },
];

const RELEASE_URL = "https://github.com/arcane-D7/micontrol/releases/latest";
const REPO_URL = "https://github.com/arcane-D7/micontrol";

function ThemeToggle() {
  const theme = useSyncExternalStore(
    (onStoreChange) => {
      const observer = new MutationObserver(onStoreChange);
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });
      return () => observer.disconnect();
    },
    () => {
      const attr = document.documentElement.getAttribute("data-theme");
      if (attr === "light" || attr === "dark") return attr;
      return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    },
    // Server/prerender snapshot: the theme defaults to dark via CSS.
    () => "dark",
  );

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      title="Toggle theme"
    >
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}

export default function App() {
  return (
    <>
      <header className="site-header">
        <div className="container">
          <a className="brand" href="#top">
            <img src="/favicon.svg" alt="" width={26} height={26} />
            mi<span>Control</span>
          </a>
          <nav className="main-nav" aria-label="Primary">
            <a href="#features">Features</a>
            <a href="#screenshots">Screenshots</a>
            <a href="#how-it-works">Under the hood</a>
            <a href="#faq">FAQ</a>
            <a className="nav-cta" href={RELEASE_URL}>
              Download
            </a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main id="top">
        {/* ── Hero ─────────────────────────────────────────────────── */}
        <section className="hero">
                  <div className="container hero-grid">
                    <div className="hero-copy">
                      <p className="eyebrow">Windows hardware control for Xiaomi laptops</p>
                      <h1>
                        Your Xiaomi laptop, <span className="accent">under your control</span>.
                      </h1>
                      <p className="hero-lede">
                        miControl is a free, open-source Windows manager for Xiaomi laptops: custom fan
                        curves, battery charge thresholds, display brightness and HDR, audio, keyboard
                        backlight, touchpad, EC RAM access, driver management and system info, all in one
                        privacy-first app.
                      </p>
                      <div className="hero-actions">
                        <a className="btn btn-primary" href={RELEASE_URL}>
                          Download v0.2.20
                        </a>
                        <a className="btn btn-ghost" href={REPO_URL}>
                          View on GitHub
                        </a>
                      </div>
                      <p className="hero-meta">
                        <span>
                          <strong>MIT</strong> licensed
                        </span>
                        <span>
                          <strong>No telemetry</strong>, no accounts
                        </span>
                        <span>
                          <strong>Windows 10/11</strong>, Xiaomi notebooks
                        </span>
                      </p>
                    </div>
                    <div className="hero-visual">
                      <img
                        src="/screenshots/app_panel_main.png"
                        alt="miControl main panel showing CPU and GPU usage, battery status at 96% charging, and Silence, Balance and Turbo performance modes"
                        width={966}
                        height={699}
                        loading="eager"
                      />
                    </div>
                  </div>
                </section>

        {/* ── What it does ─────────────────────────────────────────── */}
        <section className="section" id="features" aria-labelledby="features-title">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">01 / What it does</p>
              <h2 id="features-title">Everything the vendor app didn&#39;t give you.</h2>
              <p>
                miControl talks to the embedded controller and driver stack directly, so the
                controls are real, not cosmetic.
              </p>
            </div>
            <div className="feature-grid">
              {FEATURES.map((f) => (
                <article className="feature-card" key={f.title}>
                  <div className="icon" style={{ color: f.color }} aria-hidden="true">
                    {f.icon}
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Screenshots ──────────────────────────────────────────── */}
        <section className="section" id="screenshots" aria-labelledby="shots-title">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">02 / Screenshots</p>
              <h2 id="shots-title">A dashboard that stays out of the way.</h2>
            </div>
            <figure className="shot-frame">
              <img
                src="/screenshots/app_panel_main.png"
                alt="miControl main panel showing CPU and GPU usage, battery status at 96% charging, and Silence, Balance and Turbo performance modes"
                loading="lazy"
                width={1600}
                height={900}
              />
              <figcaption>Main panel: system overview, battery health and performance modes.</figcaption>
            </figure>
            <div className="shot-grid" style={{ marginTop: "1rem" }}>
              <figure className="shot-frame">
                <img
                  src="/screenshots/app_tray_popup.png"
                  alt="miControl system tray popup with quick controls"
                  loading="lazy"
                  width={800}
                  height={600}
                />
                <figcaption>Tray popup for quick adjustments.</figcaption>
              </figure>
              <figure className="shot-frame">
                <img
                  src="/screenshots/app_taskbar_full.png"
                  alt="miControl running on the Windows taskbar and system tray"
                  loading="lazy"
                  width={1200}
                  height={700}
                />
                <figcaption>Lives quietly in the system tray.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ── Under the hood ──────────────────────────────────────── */}
        <section className="section" id="how-it-works" aria-labelledby="how-title">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">03 / Under the hood</p>
              <h2 id="how-title">How miControl actually reaches the hardware.</h2>
              <p>
                Xiaomi&#39;s stock tooling locks hardware control behind a proprietary service. We
                reverse engineered the whole chain so miControl can speak to it directly, safely
                and locally.
              </p>
            </div>
            <div className="howit">
              <article className="step">
                <span className="step-num">STEP 01</span>
                <h3>EC RAM, via the driver</h3>
                <p>
                  The embedded controller exposes command and status windows in physical memory
                  at <code>0xFE0B0F00</code> and <code>0xFE0B0F01</code>, plus a 120-byte sensor
                  region at <code>0xFE0B0F08</code>. Access goes through the Xiaomi driver&#39;s
                  IOCTLs (<code>0x22E000</code> read, <code>0x22E004</code> write) so no raw
                  kernel mapping is needed.
                </p>
              </article>
              <article className="step">
                <span className="step-num">STEP 02</span>
                <h3>The IoTService proxy</h3>
                <p>
                  The stock <code>IoTService.exe</code> is a LocalSystem service that proxies
                  EC RAM reads and writes for the driver. miControl ships a clean-room Rust
                  replacement that passes the driver&#39;s process-name and path checks and exposes
                  the same capability over a local named pipe.
                </p>
              </article>
              <article className="step">
                <span className="step-num">STEP 03</span>
                <h3>Named-pipe IPC</h3>
                <p>
                  The app talks to the service over <code>\\.\pipe\ecram_service</code> using
                  small JSON requests, e.g.{" "}
                  <code>{'{"op":"read","addr":"0xFE0B0F00","size":8}'}</code>. Every request is
                  scoped, validated and answered locally. Nothing leaves the machine.
                </p>
              </article>
              <article className="step">
                <span className="step-num">STEP 04</span>
                <h3>The 4-phase EC command protocol</h3>
                <p>
                  Each command runs a state machine recovered by static analysis: write a
                  7-byte command (cmd_id plus device UID), trigger with <code>0x55</code>, poll
                  for the ACK (<code>0x55, cmd_id, 01, 02</code>), then read the 8-byte RET
                  frame carrying the result. 16 command IDs cover bind status, WiFi, firmware
                  version, model and laptop status reporting.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ── Download / docs ──────────────────────────────────────── */}
        <section className="section" id="download" aria-labelledby="download-title">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">04 / Get it</p>
              <h2 id="download-title">Download and documentation.</h2>
              <p>
                Grab the latest release, read the source, or dig into the reverse-engineering
                notes that made it possible.
              </p>
            </div>
            <div className="hero-actions" style={{ marginTop: 0 }}>
              <a className="btn btn-primary" href={RELEASE_URL}>
                Download v0.2.20
              </a>
              <a className="btn btn-ghost" href={`${REPO_URL}/releases`}>
                All releases
              </a>
              <a className="btn btn-ghost" href={`${REPO_URL}/tree/main/docs`}>
                Docs
              </a>
              <a className="btn btn-ghost" href={`${REPO_URL}/blob/main/LICENSE`}>
                MIT license
              </a>
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────── */}
        <section className="section" id="faq" aria-labelledby="faq-title">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">05 / FAQ</p>
              <h2 id="faq-title">Questions, answered.</h2>
            </div>
            <div className="faq">
              <details>
                <summary>Which laptops are supported?</summary>
                <p>
                  miControl targets Xiaomi notebooks, developed and tested on a Xiaomi
                  Notebook Pro 14 (2026, Intel Core Ultra + Arc). Hardware access depends on the
                  Xiaomi EC driver and IoT service being present. If your model works (or
                  doesn&#39;t), issues and PRs are welcome.
                </p>
              </details>
              <details>
                <summary>Is it safe to write to EC RAM?</summary>
                <p>
                  EC access goes through the vendor driver and a dedicated proxy service, using
                  the same command protocol the stock software uses. Fan curves and charge
                  thresholds are bounded by sane limits. As with any hardware tool, use
                  sensible values and keep an eye on temperatures.
                </p>
              </details>
              <details>
                <summary>Does it collect any data?</summary>
                <p>
                  No. There is no telemetry, no analytics and no account system. The only
                  optional network feature is the AI advisor, which is off by default and uses
                  whatever endpoint you configure: OpenAI or a fully local Ollama model.
                </p>
              </details>
              <details>
                <summary>Does the AI advisor need an API key?</summary>
                <p>
                  Not necessarily. Point it at a local Ollama instance and nothing ever leaves
                  your machine. If you prefer OpenAI, you bring your own key, which stays in
                  your local configuration.
                </p>
              </details>
              <details>
                <summary>Is it really free?</summary>
                <p>
                  Yes, MIT licensed. The full source is public, the release binaries are free
                  to download, and there are no paid tiers.
                </p>
              </details>
              <details>
                <summary>Where do I report bugs?</summary>
                <p>
                  Open an issue on GitHub. Include your laptop model, Windows version and the
                  app version; crash reports are stored locally on your machine so you can
                  attach them yourself.
                </p>
              </details>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <span>
            <span className="footer-brand">miControl</span> · MIT · v0.2.20
          </span>
          <span>
            Part of <a href="https://www.arcane-d7.com">Arcane-D7</a> ·{" "}
            <a href={REPO_URL}>GitHub</a>
          </span>
        </div>
      </footer>
    </>
  );
}
