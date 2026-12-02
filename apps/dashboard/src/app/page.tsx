const metrics = [
  { label: "Target harian", value: "15", unit: "video / hari", detail: "Target operasional" },
  { label: "Konten tersimpan", value: "—", unit: "belum tersedia", detail: "Database belum terhubung" },
  { label: "Produk showcase", value: "—", unit: "belum terhubung", detail: "Menunggu impor resmi" },
  { label: "Shopee publishing", value: "OFF", unit: "terkunci", detail: "Fail-closed policy" },
];

const stages = [
  { number: "01", title: "Product intake", detail: "Impor manual / CSV dan validasi sumber", state: "FOUNDATION" },
  { number: "02", title: "Product intelligence", detail: "Normalisasi harga, komisi, tautan, dan klaim", state: "PLANNED" },
  { number: "03", title: "AI content studio", detail: "Hook, script, caption, visual, voice, dan render", state: "PLANNED" },
  { number: "04", title: "Quality control", detail: "Pemeriksaan klaim, format, dan aset", state: "PLANNED" },
  { number: "05", title: "Calendar & approval", detail: "Penjadwalan Asia/Jakarta dan persetujuan manual", state: "PLANNED" },
  { number: "06", title: "Publishing & analytics", detail: "Hanya melalui integrasi resmi yang disetujui", state: "LOCKED" },
];

export default function Home() {
  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#overview" aria-label="VYRO Affiliate Engine home">
          <span className="brand-mark">V</span>
          <span><strong>VYRO</strong><small>MEDIA SYSTEMS</small></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#pipeline">Pipeline</a>
          <a href="#governance">Governance</a>
          <a href="#system">System</a>
        </nav>
        <span className="release-pill"><i /> FOUNDATION v0.2.0</span>
      </header>

      <section className="hero" id="overview">
        <div className="hero-copy">
          <p className="eyebrow">CREATOR OPERATIONS / AFFILIATE INTELLIGENCE</p>
          <h1>Affiliate content,<br /><em>engineered.</em></h1>
          <p className="hero-description">
            Satu control plane untuk mengelola riset produk, produksi konten AI,
            quality review, kalender publikasi, dan performa affiliate.
          </p>
          <div className="hero-actions">
            <a className="primary-link" href="#pipeline">Lihat pipeline <span>↗</span></a>
            <a className="secondary-link" href="https://github.com/razzaqinspires/vyro-affiliate-engine" target="_blank" rel="noreferrer">Repository <span>↗</span></a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="core"><span>V</span><small>CONTENT<br />ENGINE</small></div>
          <span className="orbit-label label-top">INTELLIGENCE</span>
          <span className="orbit-label label-bottom">AUTOMATION READY</span>
        </div>
      </section>

      <section className="metrics-grid" aria-label="Operational metrics">
        {metrics.map((metric, index) => (
          <article className="metric-card" key={metric.label}>
            <div className="metric-head"><span>0{index + 1}</span><span className={index === 3 ? "status-dot locked" : "status-dot"} /></div>
            <p>{metric.label}</p>
            <div className="metric-value">{metric.value}<small>{metric.unit}</small></div>
            <span className="metric-detail">{metric.detail}</span>
          </article>
        ))}
      </section>

      <section className="section-heading" id="pipeline">
        <div><p className="eyebrow">END-TO-END WORKFLOW</p><h2>Production pipeline</h2></div>
        <span className="section-note">06 MODULES / 01 CONTROL PLANE</span>
      </section>
      <section className="pipeline-grid">
        {stages.map((stage) => (
          <article className="stage-card" key={stage.number}>
            <div className="stage-top"><span>{stage.number}</span><b className={stage.state.toLowerCase()}>{stage.state}</b></div>
            <h3>{stage.title}</h3>
            <p>{stage.detail}</p>
            <div className="stage-rule"><span /></div>
          </article>
        ))}
      </section>

      <section className="governance-panel" id="governance">
        <div className="governance-icon">!</div>
        <div>
          <p className="eyebrow">PUBLISHING GOVERNANCE</p>
          <h2>Shopee integration remains locked.</h2>
          <p>
            Engine ini tidak melakukan scraping, memakai endpoint privat, atau mengotomatisasi
            akun melalui browser. Publikasi hanya dapat dibuka setelah otorisasi tertulis,
            dokumentasi resmi terkini, dan scope API yang tepat diverifikasi.
          </p>
        </div>
        <span className="locked-pill">PUBLISHING OFF</span>
      </section>

      <section className="system-section" id="system">
        <div className="section-heading">
          <div><p className="eyebrow">INFRASTRUCTURE</p><h2>System readiness</h2></div>
          <span className="section-note">CURRENT RELEASE</span>
        </div>
        <div className="system-grid">
          <article><span className="system-indicator online" /><div><strong>Dashboard</strong><small>Deployed on Vercel</small></div><b>READY</b></article>
          <article><span className="system-indicator pending" /><div><strong>API service</strong><small>Code ready · host not configured</small></div><b>LOCAL</b></article>
          <article><span className="system-indicator pending" /><div><strong>PostgreSQL / Redis</strong><small>Local Docker configuration only</small></div><b>LOCAL</b></article>
          <article><span className="system-indicator locked" /><div><strong>Shopee connector</strong><small>Authorization gate not cleared</small></div><b>LOCKED</b></article>
        </div>
      </section>

      <footer className="footer">
        <span>VYRO MEDIA SYSTEMS <small>· AFFILIATE ENGINE v0.2.0</small></span>
        <span>ASIA/JAKARTA <i /> BUILT FOR CONTROL</span>
      </footer>
    </main>
  );
}
