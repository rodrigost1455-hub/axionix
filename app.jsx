const { useState, useEffect, useRef } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#22d3ee",
  "accent2": "#3b82f6",
  "heroLayout": "split",
  "showGrid": true,
  "videoGlow": "cyan",
  "density": "comfortable"
}/*EDITMODE-END*/;

// ---------- Icons ----------
const Icon = {
  Whatsapp: (p) => (
    <svg viewBox="0 0 24 24" width={p.size || 18} height={p.size || 18} fill="currentColor" {...p}>
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .17 5.32.17 11.87a11.8 11.8 0 0 0 1.59 5.93L0 24l6.35-1.66a11.9 11.9 0 0 0 5.7 1.45h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.17-1.24-6.15-3.42-8.43zM12.06 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.22-3.77.99 1.01-3.67-.24-.38a9.88 9.88 0 0 1-1.52-5.27c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.13 1.03 6.99 2.9a9.84 9.84 0 0 1 2.9 6.99c-.01 5.45-4.44 9.88-9.86 9.88zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.21 5.08 4.5.71.3 1.26.48 1.69.62.71.23 1.36.19 1.87.12.57-.08 1.76-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/>
    </svg>
  ),
  Arrow: (p) => (
    <svg viewBox="0 0 24 24" width={p.size || 14} height={p.size || 14} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <line x1="5" y1="12" x2="19" y2="12"/>
      <polyline points="12 5 19 12 12 19"/>
    </svg>
  ),
  Check: (p) => (
    <svg viewBox="0 0 24 24" width={p.size || 14} height={p.size || 14} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  Lock: (p) => (
    <svg viewBox="0 0 24 24" width={p.size || 14} height={p.size || 14} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="3" y="11" width="18" height="11" rx="2"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>
  ),
  Bolt: (p) => (
    <svg viewBox="0 0 24 24" width={p.size || 16} height={p.size || 16} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  ),
  Mail: (p) => (
    <svg viewBox="0 0 24 24" width={p.size || 16} height={p.size || 16} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="2" y="4" width="20" height="16" rx="2"/>
      <path d="m22 7-10 6L2 7"/>
    </svg>
  ),
  MapPin: (p) => (
    <svg viewBox="0 0 24 24" width={p.size || 14} height={p.size || 14} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  ),
};

// ---------- Navbar ----------
function Navbar() {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const links = [
    { id: 'servicios', label: 'Servicios', href: '#servicios' },
    { id: 'pos', label: 'POS', href: 'POS.html' },
    { id: 'flowmind', label: 'FlowMind', href: 'FlowMind.html', badge: 'NEW', color: '168,85,247' },
    { id: 'energy', label: 'Energy', href: 'Energy.html', badge: 'NEW', color: '74,222,128' },
    { id: 'proyectos', label: 'Proyectos', href: 'Proyectos.html' },
    { id: 'contacto', label: 'Contacto', href: '#contacto' },
  ];
  const badge = (l) => l.badge && (
    <span className="mono" style={{
      fontSize: 9, padding: '1px 5px', borderRadius: 4,
      background: `rgba(${l.color},0.12)`,
      border: `1px solid rgba(${l.color},0.35)`,
      color: `rgb(${l.color})`, letterSpacing: '0.04em', lineHeight: '14px'
    }}>{l.badge}</span>
  );
  return (
    <nav className="nav">
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: 'var(--text)' }}>
          <div className="logo-mark" />
          <span style={{ fontWeight: 700, fontSize: 17, letterSpacing: '-0.01em' }}>AXIONIX</span>
          <span className="mono hide-xs" style={{ fontSize: 10, color: 'var(--text-faint)', border: '1px solid var(--line)', padding: '2px 6px', borderRadius: 4, marginLeft: 4 }}>v3.2</span>
        </a>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="hide-mobile">
          {links.map(l => (
            <a key={l.id} href={l.href} className={`nav-link ${active === l.id ? 'active' : ''}`} onClick={() => setActive(l.id)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              {l.label}{badge(l)}
            </a>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <a href="https://wa.me/526183259452" target="_blank" rel="noopener" aria-label="WhatsApp" className="btn btn-ghost" style={{ color: '#25D366', padding: '8px 12px', fontSize: 13 }}>
            <Icon.Whatsapp size={15} />
            <span className="mono hide-mobile">+52 618 325 9452</span>
          </a>
          <a href="#login" className="btn btn-glow hide-xs" style={{ padding: '9px 18px', fontSize: 13 }}>
            <Icon.Lock size={13} /> Iniciar Sesión
          </a>
          <button className="menu-btn" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} onClick={() => setOpen(o => !o)}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></> : <><line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/></>}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="mobile-menu">
          {links.map(l => (
            <a key={l.id} href={l.href} onClick={() => setOpen(false)}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>{l.label}{badge(l)}</span>
              <Icon.Arrow size={14} />
            </a>
          ))}
          <a href="#login" className="btn btn-glow" onClick={() => setOpen(false)} style={{ marginTop: 14, justifyContent: 'center' }}>
            <Icon.Lock size={13} /> Iniciar Sesión
          </a>
        </div>
      )}
      <style>{`
        .menu-btn { display: none; background: transparent; border: 1px solid var(--line-strong); color: var(--text); width: 44px; height: 44px; border-radius: 10px; align-items: center; justify-content: center; cursor: pointer; }
        .mobile-menu { position: absolute; top: 100%; left: 0; right: 0; padding: 12px 20px 24px; background: #05070d; border-bottom: 1px solid var(--line-strong); display: flex; flex-direction: column; box-shadow: 0 30px 60px -20px rgba(0,0,0,.8); }
        .mobile-menu > a:not(.btn) { display: flex; justify-content: space-between; align-items: center; padding: 16px 4px; font-size: 18px; font-weight: 600; color: var(--text); text-decoration: none; border-bottom: 1px solid var(--line); }
        .mobile-menu > a:not(.btn) svg { color: var(--accent); }
        @media (min-width: 1181px) { .mobile-menu { display: none; } }
        @media (max-width: 1180px) { .hide-mobile { display: none !important; } .menu-btn { display: inline-flex; } }
        @media (max-width: 560px) { .hide-xs { display: none !important; } }
      `}</style>
    </nav>
  );
}

// ---------- Hero Parallax Shapes ----------
function HeroParallax() {
  const shapesRef = useRef([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      const speeds = [10, 16, 8, 22, 13];
      shapesRef.current.forEach((el, i) => {
        if (!el) return;
        el.style.transform = `translate(${x * speeds[i]}px, ${y * speeds[i]}px)`;
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const base = { position: 'absolute', pointerEvents: 'none', transition: 'transform 0.12s ease-out' };

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {/* Large circle top-left */}
      <svg ref={el => shapesRef.current[0] = el} style={{ ...base, top: '8%', left: '3%', opacity: 0.18 }} width="140" height="140" viewBox="0 0 140 140" fill="none">
        <circle cx="70" cy="70" r="68" stroke="var(--accent)" strokeWidth="1.5"/>
        <circle cx="70" cy="70" r="48" stroke="var(--accent)" strokeWidth="0.75" strokeDasharray="5 10"/>
      </svg>

      {/* Triangle bottom-left */}
      <svg ref={el => shapesRef.current[1] = el} style={{ ...base, bottom: '15%', left: '1%', opacity: 0.15 }} width="90" height="90" viewBox="0 0 90 90" fill="none">
        <polygon points="45,6 84,78 6,78" stroke="var(--accent-2)" strokeWidth="1.5"/>
        <polygon points="45,22 70,66 20,66" stroke="var(--accent-2)" strokeWidth="0.5" opacity="0.6"/>
      </svg>

      {/* Hexagon top-right */}
      <svg ref={el => shapesRef.current[2] = el} style={{ ...base, top: '12%', right: '6%', opacity: 0.2 }} width="100" height="100" viewBox="0 0 100 100" fill="none">
        <polygon points="50,5 88,27.5 88,72.5 50,95 12,72.5 12,27.5" stroke="var(--accent)" strokeWidth="1.5"/>
        <polygon points="50,22 72,34.5 72,59.5 50,72 28,59.5 28,34.5" stroke="var(--accent)" strokeWidth="0.6" opacity="0.5"/>
      </svg>

      {/* Cross bottom-right */}
      <svg ref={el => shapesRef.current[3] = el} style={{ ...base, bottom: '20%', right: '4%', opacity: 0.22 }} width="56" height="56" viewBox="0 0 56 56" fill="none">
        <line x1="28" y1="4" x2="28" y2="52" stroke="var(--accent-2)" strokeWidth="1.5"/>
        <line x1="4" y1="28" x2="52" y2="28" stroke="var(--accent-2)" strokeWidth="1.5"/>
        <circle cx="28" cy="28" r="6" stroke="var(--accent-2)" strokeWidth="1"/>
      </svg>

      {/* Rotated diamond mid-right */}
      <svg ref={el => shapesRef.current[4] = el} style={{ ...base, top: '42%', right: '14%', opacity: 0.16 }} width="60" height="60" viewBox="0 0 60 60" fill="none">
        <rect x="12" y="12" width="36" height="36" stroke="var(--accent)" strokeWidth="1.5" transform="rotate(45 30 30)"/>
        <rect x="20" y="20" width="20" height="20" stroke="var(--accent)" strokeWidth="0.6" transform="rotate(45 30 30)"/>
      </svg>

      {/* Scan-line dots grid */}
      <svg style={{ ...base, top: '30%', left: '8%', opacity: 0.12 }} width="80" height="80" viewBox="0 0 80 80" fill="none">
        {[0,20,40,60].map(row => [0,20,40,60].map(col => (
          <circle key={`${row}-${col}`} cx={col + 10} cy={row + 10} r="1.5" fill="var(--accent)"/>
        )))}
      </svg>
    </div>
  );
}

// ---------- Hero ----------
function Hero() {
  const videoRef = useRef(null);
  return (
    <section style={{ paddingTop: 72, paddingBottom: 88, position: 'relative', overflow: 'hidden' }}>
      <HeroParallax />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="fade-up" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 48, alignItems: 'center' }}>
          {/* copy */}
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.1fr)', gap: 56, alignItems: 'center' }} className="hero-grid">
            <div style={{ maxWidth: 580 }}>
              <div className="tag" style={{ marginBottom: 24 }}>
                <span className="pulse-dot" />
                <span>SISTEMA OPERATIVO EMPRESARIAL · MX</span>
              </div>
              <h1 style={{ marginBottom: 24 }}>
                Automatiza y <span className="gradient-text">escala</span> tu negocio con Axionix.
              </h1>
              <p style={{ fontSize: 18, color: 'var(--text-dim)', maxWidth: 520, marginBottom: 36 }}>
                El sistema operativo empresarial y plataforma de Punto de Venta (POS) en la nube, diseñado para negocios locales y empresas en crecimiento en México.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 32 }}>
                <a href="#servicios" className="btn btn-primary" style={{ padding: '14px 22px', fontSize: 15 }}>
                  Explorar Plataforma <Icon.Arrow size={15} />
                </a>
                <a href="POS.html" className="btn btn-outline" style={{ padding: '14px 22px', fontSize: 15 }}>
                  Conocer Axionix POS
                </a>
              </div>
              <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                {[
                  { n: '99.98%', l: 'Uptime SLA' },
                  { n: '< 50ms', l: 'Latencia p95' },
                  { n: 'SOC 2', l: 'Certificado' },
                ].map(s => (
                  <div key={s.l}>
                    <div className="mono" style={{ fontSize: 20, fontWeight: 500, color: 'var(--text)' }}>{s.n}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 2 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* video */}
            <div style={{ position: 'relative' }}>
              <VideoPanel videoRef={videoRef} />
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) { .hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; } }
      `}</style>
    </section>
  );
}

function VideoPanel({ videoRef }) {
  return (
    <div style={{ position: 'relative' }}>
      {/* Floating UI labels around video */}
      <div style={{ position: 'absolute', top: -14, left: 20, zIndex: 3 }}>
        <div className="tag" style={{ background: 'rgba(5,7,13,0.9)' }}>
          <span className="pulse-dot" />
          AXIONIX_CORE · ACTIVE
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: -14, right: 20, zIndex: 3 }}>
        <div className="tag" style={{ background: 'rgba(5,7,13,0.9)' }}>
          <Icon.Bolt size={12} />
          <span>NODE.REGION: MX-CENTRAL</span>
        </div>
      </div>

      <div className="hero-video-wrap corner-marks">
        <div className="hero-video-inner" style={{ aspectRatio: '16 / 10' }}>
          <video
            ref={videoRef}
            autoPlay loop muted playsInline poster="assets/axionix-hero-poster.webp" aria-hidden="true"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            onError={(e) => { e.target.style.display = 'none'; }}
          >
            <source src="assets/axionix-hero-v2.mp4" type="video/mp4" />
          </video>
          {/* scanline overlay */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(180deg, transparent 0%, transparent 95%, rgba(34,211,238,0.12) 100%)',
            mixBlendMode: 'screen',
            pointerEvents: 'none'
          }} />
          {/* subtle inner border */}
          <div style={{
            position: 'absolute', inset: 8, borderRadius: 12,
            border: '1px solid rgba(34,211,238,0.15)',
            pointerEvents: 'none'
          }} />
        </div>
      </div>

      {/* Code strip underneath */}
      <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 4px' }}>
        <span className="code-line">
          <span className="k">axionix</span>.runtime(<span className="s">"production"</span>)
        </span>
        <span className="code-line" style={{ color: 'var(--accent)' }}>
          ● streaming
        </span>
      </div>
    </div>
  );
}

// ---------- Big Stats ----------
function StatItem({ value, suffix, prefix, label, decimals }) {
  const [count, setCount] = useState(0);
  const elRef = useRef(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    let started = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) {
        started = true;
        const duration = 2000;
        const startTime = performance.now();
        const tick = (now) => {
          const t = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setCount(parseFloat((eased * value).toFixed(decimals || 0)));
          if (t < 1) requestAnimationFrame(tick);
          else setCount(value);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.3 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, decimals]);

  const display = decimals > 0 ? count.toFixed(decimals) : Math.floor(count);

  return (
    <div ref={elRef} style={{
      textAlign: 'center',
      padding: '40px 20px',
      borderRight: '1px solid var(--line)',
      position: 'relative',
    }} className="stat-item">
      <div style={{
        fontSize: 'clamp(56px, 9vw, 112px)',
        fontWeight: 700,
        color: 'var(--accent)',
        lineHeight: 1,
        letterSpacing: '-0.04em',
        fontFamily: 'Inter, sans-serif',
        marginBottom: 14,
      }}>
        {prefix}{display}{suffix}
      </div>
      <div style={{
        fontSize: 13,
        color: 'var(--text-faint)',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        fontFamily: 'JetBrains Mono, monospace',
      }}>
        {label}
      </div>
    </div>
  );
}

function BigStats() {
  const stats = [
    { value: 7, suffix: '+', prefix: '', label: 'Clientes activos', decimals: 0 },
    { value: 3, suffix: '', prefix: '', label: 'Divisiones del producto', decimals: 0 },
    { value: 99.98, suffix: '%', prefix: '', label: 'Uptime SLA garantizado', decimals: 2 },
    { value: 2, suffix: 'hrs', prefix: '< ', label: 'Tiempo de respuesta', decimals: 0 },
  ];

  return (
    <section style={{ position: 'relative' }}>
      {/* Top separator */}
      <div style={{
        height: 1,
        background: 'linear-gradient(90deg, transparent 0%, var(--accent) 30%, var(--accent-2) 60%, var(--accent) 80%, transparent 100%)',
      }} />

      <div style={{ padding: '8px 0' }}>
        <div className="container">
          <div className="stats-grid">
            {stats.map((s, i) => (
              <StatItem key={i} {...s} />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom separator */}
      <div style={{
        height: 1,
        background: 'linear-gradient(90deg, transparent 0%, var(--accent) 30%, var(--accent-2) 60%, var(--accent) 80%, transparent 100%)',
      }} />

      <style>{`
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
        }
        .stat-item:last-child { border-right: none; }
        @media (max-width: 768px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr); }
          .stat-item:nth-child(2) { border-right: none; }
          .stat-item:nth-child(3) { border-right: 1px solid var(--line); border-top: 1px solid var(--line); }
          .stat-item:nth-child(4) { border-right: none; border-top: 1px solid var(--line); }
        }
      `}</style>
    </section>
  );
}

// ---------- Divisions Bento ----------
function Divisions() {
  return (
    <section id="plataforma" style={{ paddingTop: 40, paddingBottom: 100 }}>
      <div className="container">
        <div style={{ maxWidth: 720, marginBottom: 48 }}>
          <div className="tag" style={{ marginBottom: 16 }}>
            <span style={{ width: 6, height: 6, borderRadius: 2, background: 'var(--accent)' }} />
            LÍNEAS DE PRODUCTO
          </div>
          <h2>Tres divisiones. <span style={{ color: 'var(--text-dim)' }}>Una plataforma unificada.</span></h2>
          <p style={{ marginTop: 16, fontSize: 16 }}>
            Cada división comparte el mismo núcleo: autenticación, base de datos, permisos granulares y sincronización en tiempo real. Adopta una o las tres.
          </p>
        </div>

        <div className="bento">
          <DivisionCard
            size="large"
            tag="01 · CORE SAAS"
            title="Axionix Core"
            subtitle="Automatización para negocios basados en servicio."
            body="Soluciones de automatización para clínicas, barberías y restaurantes. Agenda inteligente, expediente digital, flujos operativos y reportes en una sola vista."
            industries={['Clínicas', 'Barberías', 'Restaurantes', 'Spa & Estética']}
            accent="var(--accent)"
            visual={<CoreVisual />}
          />
          <DivisionCard
            tag="02 · AXIONIX POS"
            title="Axionix POS"
            subtitle="Punto de venta ágil, hardware-friendly."
            body="Sistemas de punto de venta ágiles para refaccionarias, retail y tortillerías. Inventario multi-sucursal, facturación y cortes en segundos."
            industries={['Refaccionarias', 'Retail', 'Tortillerías']}
            accent="#3B82F6"
            visual={<PosVisual />}
          />
          <DivisionCard
            tag="03 · ENTERPRISE"
            title="Proyectos a la Medida"
            subtitle="Desarrollo enterprise dedicado."
            body="Desarrollo Enterprise y compromisos específicos, como nuestro caso Tracto Partes La Curva. Equipo dedicado, SLA y roadmap compartido."
            industries={['Industrial', 'Refacciones', 'Logística']}
            accent="#A78BFA"
            visual={<EnterpriseVisual />}
          />
        </div>
      </div>
    </section>
  );
}

function DivisionCard({ size, tag, title, subtitle, body, industries, accent, visual }) {
  const ref = useRef(null);
  const onMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    ref.current.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <div ref={ref} className="card" onMouseMove={onMove} style={{
      gridColumn: size === 'large' ? 'span 1' : undefined,
      display: 'flex', flexDirection: 'column', minHeight: 440
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <span className="mono" style={{ fontSize: 11, color: accent, letterSpacing: '0.08em' }}>{tag}</span>
        <div style={{ width: 6, height: 6, borderRadius: '50%', background: accent, boxShadow: `0 0 10px ${accent}` }} />
      </div>

      <div style={{
        borderRadius: 12,
        border: '1px solid var(--line)',
        background: 'rgba(2,8,22,0.6)',
        height: 160,
        position: 'relative',
        overflow: 'hidden',
        marginBottom: 24
      }}>
        <div className="glyph-grid" />
        {visual}
      </div>

      <h3 style={{ fontSize: 22, marginBottom: 6 }}>{title}</h3>
      <div style={{ fontSize: 14, color: accent, marginBottom: 12, fontWeight: 500 }}>{subtitle}</div>
      <p style={{ fontSize: 14, marginBottom: 20 }}>{body}</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto' }}>
        {industries.map(i => (
          <span key={i} style={{
            fontSize: 11, padding: '4px 10px',
            border: '1px solid var(--line)',
            borderRadius: 999,
            color: 'var(--text-dim)',
            background: 'rgba(255,255,255,0.02)'
          }}>{i}</span>
        ))}
      </div>

      <a href="#" style={{
        marginTop: 20, display: 'inline-flex', alignItems: 'center', gap: 6,
        fontSize: 13, color: accent, textDecoration: 'none', fontWeight: 500
      }}>
        Explorar división <Icon.Arrow size={12} />
      </a>
    </div>
  );
}

// Division visuals
function CoreVisual() {
  return (
    <div style={{ position: 'absolute', inset: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
      {[
        { t: '09:00', n: 'Limpieza dental', s: 'Dr. Ramírez', c: 'var(--accent)' },
        { t: '10:30', n: 'Corte + Barba', s: 'Miguel R.', c: '#3B82F6' },
        { t: '13:00', n: 'Mesa 4 · 6 pax', s: 'Reserva', c: '#A78BFA' },
      ].map((r, i) => (
        <div key={i} style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '8px 12px',
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid var(--line)',
          borderRadius: 8,
          fontSize: 11,
          animation: `fadeUp 0.6s ${0.1 + i * 0.1}s both`
        }}>
          <span className="mono" style={{ color: r.c, fontWeight: 500 }}>{r.t}</span>
          <span style={{ color: 'var(--text)', flex: 1 }}>{r.n}</span>
          <span style={{ color: 'var(--text-faint)' }}>{r.s}</span>
          <div style={{ width: 4, height: 4, borderRadius: '50%', background: r.c }} />
        </div>
      ))}
    </div>
  );
}

function PosVisual() {
  return (
    <div style={{ position: 'absolute', inset: 20, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 10px', background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 6, fontSize: 11 }}>
        <span className="mono" style={{ color: 'var(--text-dim)' }}>TICKET #04821</span>
        <span className="mono" style={{ color: '#3B82F6', fontWeight: 600 }}>$1,284.00 MXN</span>
      </div>
      {[
        { n: 'Balata FR', q: '×2', p: '320' },
        { n: 'Filtro aceite', q: '×1', p: '180' },
        { n: 'Aceite 5W30', q: '×4', p: '520' },
        { n: 'Mano de obra', q: '', p: '264' },
      ].map((it, i) => (
        <div key={i} style={{
          padding: '6px 8px', fontSize: 10,
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid var(--line)', borderRadius: 6,
        }}>
          <div style={{ color: 'var(--text)', marginBottom: 2, display: 'flex', justifyContent: 'space-between' }}>
            <span>{it.n}</span><span className="mono" style={{ color: 'var(--text-faint)' }}>{it.q}</span>
          </div>
          <div className="mono" style={{ color: '#3B82F6', fontSize: 11 }}>${it.p}</div>
        </div>
      ))}
    </div>
  );
}

function EnterpriseVisual() {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg viewBox="0 0 300 160" style={{ width: '100%', height: '100%' }}>
        <defs>
          <linearGradient id="eline" x1="0" x2="1">
            <stop offset="0" stopColor="#A78BFA" stopOpacity="0.1"/>
            <stop offset="0.5" stopColor="#A78BFA" stopOpacity="0.8"/>
            <stop offset="1" stopColor="#A78BFA" stopOpacity="0.1"/>
          </linearGradient>
        </defs>
        {[0, 40, 80, 120, 160].map(y => (
          <line key={y} x1="20" y1={y + 10} x2="280" y2={y + 10} stroke="rgba(167,139,250,0.08)" />
        ))}
        {[45, 70, 55, 90, 75, 110, 95, 130, 115, 140].map((v, i) => (
          <rect key={i} x={30 + i * 25} y={150 - v} width="14" height={v}
                fill="url(#eline)" rx="2"
                style={{ animation: `fadeUp 0.6s ${i * 0.05}s both` }}/>
        ))}
        <text x="20" y="20" fill="#A78BFA" fontSize="9" fontFamily="JetBrains Mono" opacity="0.7">TRACTO_PARTES / ops.throughput</text>
      </svg>
    </div>
  );
}

// ---------- Servicios ----------
const SvcIcon = {
  ai: (p) => <Icon.Whatsapp size={30} />,
  inventory: () => <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/></svg>,
  booking: () => <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4M8.5 14h2M13.5 14h2M8.5 17h2"/></svg>,
  web: () => <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 21h8M12 16v5"/></svg>,
  pos: () => <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><rect x="8" y="6" width="8" height="4" rx="1"/><path d="M8 14h2M12 14h2M8 17h2M12 17h2"/></svg>,
  menu: () => <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 16a8 8 0 0 1 16 0"/><path d="M2 16h20v2.5H2zM12 8V6"/></svg>,
  qr: () => <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M17 20h4M20 17v.01"/></svg>,
  maps: () => <Icon.MapPin size={30} />,
  energy: () => <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></svg>,
};

function wa(text) {
  return 'https://wa.me/526183259452?text=' + encodeURIComponent('Hola, me interesa: ' + text);
}

function Servicios() {
  const items = [
    { icon: 'ai', color: '37,211,102', title: 'Agentes de IA para WhatsApp', desc: 'Atiende, cotiza, reserva y vende automáticamente con IA.', href: wa('Agentes de IA para WhatsApp') },
    { icon: 'inventory', color: '99,140,255', title: 'Digitalización de inventario', desc: 'Controla tu inventario en la nube, con stock, alertas y reportes.', href: wa('Digitalización de inventario') },
    { icon: 'booking', color: '34,211,238', title: 'Páginas web con reservaciones', desc: 'Permite a tus clientes reservar citas, mesas o servicios en línea.', href: wa('Páginas web con reservaciones') },
    { icon: 'web', color: '34,211,238', title: 'Páginas web empresariales', desc: 'Sitios modernos, rápidos y optimizados para impulsar tu marca.', href: wa('Páginas web empresariales') },
    { icon: 'pos', color: '99,140,255', title: 'Punto de venta (POS)', desc: 'Vende, cobra y gestiona tu negocio desde cualquier lugar.', href: 'POS.html' },
    { icon: 'menu', color: '34,211,238', title: 'Menús digitales (sitio web)', desc: 'Muestra tu menú en línea, siempre actualizado y con tu propia marca.', href: wa('Menús digitales (sitio web)') },
    { icon: 'qr', color: '34,211,238', title: 'Acceso al menú con NFC y QR', desc: 'Conecta a tus clientes con tu menú digital al instante.', href: wa('Acceso al menú con NFC y QR') },
    { icon: 'maps', color: '248,113,113', title: 'Accesos directos a reseñas en Google Maps', desc: 'Facilita que tus clientes te recomienden y mejora tu reputación en línea.', href: wa('Accesos directos a reseñas en Google Maps') },
    { icon: 'energy', color: '74,222,128', title: 'Axionix Energy', desc: 'Instalación, reparación y mantenimiento de paneles solares.', href: 'Energy.html', badge: 'Nuevo' },
  ];
  return (
    <section id="servicios" style={{ padding: '24px 0 40px' }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 40px' }}>
          <h2>Servicios de Axionix</h2>
          <p style={{ marginTop: 12, fontSize: 16 }}>Un ecosistema completo para operar, automatizar y hacer crecer tu negocio.</p>
        </div>
        <div className="svc-grid">
          {items.map(it => {
            const Ico = SvcIcon[it.icon];
            const external = it.href.startsWith('http');
            return (
              <a key={it.title} href={it.href} className="svc-card" style={{ '--c': it.color }}
                {...(external ? { target: '_blank', rel: 'noopener' } : {})}>
                <div className="svc-ico"><Ico /></div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  {it.badge && <span className="mono svc-badge">{it.badge}</span>}
                  <h3 className="svc-title">{it.title}</h3>
                  <p className="svc-desc">{it.desc}</p>
                </div>
                <Icon.Arrow size={16} />
              </a>
            );
          })}
        </div>
        <div style={{ textAlign: 'center', marginTop: 28 }}>
          <a href="Paquetes.html" className="btn btn-outline" style={{ padding: '14px 24px', fontSize: 15 }}>
            Ver paquetes por giro de negocio <Icon.Arrow size={15} />
          </a>
        </div>
      </div>
      <style>{`
        .svc-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        .svc-card { display: flex; align-items: center; gap: 16px; padding: 18px 20px; min-height: 108px; border-radius: 14px; text-decoration: none; color: var(--text); background: linear-gradient(180deg, rgba(13,20,38,0.85), rgba(10,15,28,0.7)); border: 1px solid var(--line-strong); transition: all .25s ease; }
        .svc-card:hover { transform: translateY(-3px); border-color: rgba(var(--c), 0.7); box-shadow: 0 16px 40px -18px rgba(var(--c), 0.55); }
        .svc-card > svg { color: var(--text-faint); transition: all .2s ease; flex: none; }
        .svc-card:hover > svg { color: rgb(var(--c)); transform: translateX(3px); }
        .svc-ico { width: 64px; height: 64px; border-radius: 16px; display: grid; place-items: center; flex: none; color: rgb(var(--c)); background: rgba(var(--c), 0.10); border: 1px solid rgba(var(--c), 0.28); }
        .svc-title { font-size: 16px; font-weight: 700; line-height: 1.25; letter-spacing: -0.01em; }
        .svc-desc { font-size: 13px; line-height: 1.45; margin-top: 4px; color: var(--text-dim); }
        .svc-badge { display: inline-block; margin-bottom: 6px; font-size: 10px; padding: 2px 8px; border-radius: 999px; background: rgba(var(--c), 0.18); border: 1px solid rgba(var(--c), 0.4); color: rgb(var(--c)); }
        @media (max-width: 980px) { .svc-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 640px) { .svc-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}

// ---------- ¿Por qué Axionix? ----------
function PorQue() {
  const items = [
    { t: 'Automatización', d: 'Digitaliza procesos y reduce tareas manuales.', i: <><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/></> },
    { t: 'Ahorro de tiempo', d: 'Haz más en menos tiempo con herramientas integradas.', i: <><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></> },
    { t: 'Escalabilidad', d: 'Crece sin límites, desde un comercio local hasta una empresa.', i: <><rect x="3" y="14" width="4.5" height="7" rx="1"/><rect x="9.8" y="9" width="4.5" height="12" rx="1"/><rect x="16.5" y="3" width="4.5" height="18" rx="1"/></> },
    { t: 'Soporte y acompañamiento', d: 'Te apoyamos en la implementación y en el día a día de tu operación.', i: <><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-3.5 3-5.5 6.5-5.5s6 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2 .6 3.200 2.400 3.500 5.200"/></> },
  ];
  return (
    <section id="beneficios" style={{ padding: '40px 0 72px' }}>
      <div className="container">
        <div className="why-grid">
          <div>
            <h2 style={{ fontSize: 'clamp(24px, 2.6vw, 32px)' }}>¿Por qué elegir <span className="gradient-text">Axionix</span>?</h2>
            <p style={{ marginTop: 10, fontSize: 15 }}>Tecnología, acompañamiento y crecimiento real para tu negocio.</p>
          </div>
          {items.map(x => (
            <div key={x.t} className="why-item">
              <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent)', flex: 'none' }}>{x.i}</svg>
              <div>
                <h4 style={{ fontSize: 15, fontWeight: 700 }}>{x.t}</h4>
                <p style={{ fontSize: 13, marginTop: 4 }}>{x.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .why-grid { display: grid; grid-template-columns: 1.1fr repeat(4, 1fr); gap: 24px; align-items: start; padding: 28px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
        .why-item { display: flex; gap: 14px; padding-left: 20px; border-left: 1px solid var(--line-strong); }
        @media (max-width: 1100px) { .why-grid { grid-template-columns: 1fr 1fr; } .why-grid > div:first-child { grid-column: 1 / -1; } }
        @media (max-width: 600px) { .why-grid { grid-template-columns: 1fr; } .why-item { border-left: 0; padding-left: 0; } }
      `}</style>
    </section>
  );
}

// ---------- Case Logos ----------
function CaseStrip() {
  const items = ['Tracto Partes La Curva', 'Clínica Dental NorteSur', 'Barbershop District', 'La Tortillería Central', 'Refaccionaria Pacífico', 'Nodo Restaurante'];
  return (
    <section style={{ padding: '24px 0 64px', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
      <div className="container">
        <div className="mono" style={{ fontSize: 11, color: 'var(--text-faint)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 20, textAlign: 'center' }}>
          Operando para equipos en México
        </div>
        <div style={{ overflow: 'hidden', maskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)', WebkitMaskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)' }}>
          <div className="marquee-track">
            {[...items, ...items].map((x, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                color: 'var(--text-dim)', fontSize: 15, fontWeight: 500,
                whiteSpace: 'nowrap', letterSpacing: '-0.01em'
              }}>
                <div style={{ width: 20, height: 20, borderRadius: 4, background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', opacity: 0.5 }} />
                {x}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Casos de Éxito ----------
function CasoCard({ tag, title, desc, url }) {
  const ref = useRef(null);
  const onMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    ref.current.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <div ref={ref} className="card caso-card" onMouseMove={onMove}>
      <span style={{
        display: 'inline-block',
        fontSize: 11,
        color: 'var(--accent)',
        border: '1px solid rgba(34,211,238,0.25)',
        borderRadius: 999,
        padding: '4px 12px',
        marginBottom: 20,
        fontFamily: 'JetBrains Mono, monospace',
        letterSpacing: '0.04em',
        background: 'rgba(34,211,238,0.04)',
      }}>
        {tag}
      </span>
      <h3 style={{ fontSize: 22, marginBottom: 10, color: 'var(--text)', letterSpacing: '-0.02em' }}>{title}</h3>
      <p style={{ fontSize: 15, lineHeight: 1.6, marginBottom: 28, color: 'var(--text-dim)' }}>{desc}</p>
      <a
        href={url}
        target={url !== '#' ? '_blank' : undefined}
        rel={url !== '#' ? 'noopener noreferrer' : undefined}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 7,
          fontSize: 13, color: 'var(--accent)', textDecoration: 'none', fontWeight: 600,
          padding: '8px 16px',
          border: '1px solid rgba(34,211,238,0.2)',
          borderRadius: 8,
          background: 'rgba(34,211,238,0.04)',
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(34,211,238,0.1)'; e.currentTarget.style.borderColor = 'var(--accent)'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(34,211,238,0.04)'; e.currentTarget.style.borderColor = 'rgba(34,211,238,0.2)'; }}
      >
        Ver proyecto <Icon.Arrow size={12} />
      </a>
    </div>
  );
}

function CasosList() {
  const projects = [
    {
      tag: 'Refaccionaria & Logística',
      title: 'Tracto Partes La Curva',
      desc: 'Agente de ventas IA + inventario con 1,867 productos',
      url: 'https://tractopartes-production.up.railway.app',
    },
    {
      tag: 'Barbershop Luxury',
      title: 'BR Studio',
      desc: 'Sitio con sistema de reservas WhatsApp, estética dark marble/gold',
      url: '#',
    },
    {
      tag: 'Implementación SaaS',
      title: 'Bigote Rojo',
      desc: 'Agenda, contacto y experiencia de marca sobre Axionix Core',
      url: 'https://bigote-rojo.vercel.app',
    },
    {
      tag: 'Bar & Bebidas',
      title: 'Clamatos JJ',
      desc: 'SPA con carrito, LocalStorage y datos reales de productos',
      url: 'https://clamatos-jj-eight.vercel.app',
    },
  ];

  return (
    <section style={{ padding: '100px 0' }}>
      <div className="container">
        <div style={{ maxWidth: 720, marginBottom: 56 }}>
          <div className="tag" style={{ marginBottom: 16 }}>
            <span style={{ width: 6, height: 6, borderRadius: 2, background: 'var(--accent)' }} />
            CASOS DE ÉXITO
          </div>
          <h2>Proyectos que hablan <span className="gradient-text">por sí solos.</span></h2>
        </div>

        <div className="casos-grid">
          {projects.map((p, i) => (
            <CasoCard key={i} {...p} />
          ))}
        </div>
      </div>

      <style>{`
        .casos-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
        .caso-card:hover {
          border-color: var(--accent) !important;
          box-shadow: 0 0 0 1px var(--accent), 0 0 40px -12px var(--accent-glow) !important;
          transform: translateY(-4px) !important;
        }
        @media (max-width: 768px) { .casos-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}

// ---------- Testimoniales ----------
function TestimonialCard({ initials, name, role, text }) {
  const ref = useRef(null);
  const onMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    ref.current.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <div ref={ref} className="card" onMouseMove={onMove} style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', gap: 3, marginBottom: 20 }}>
        {[...Array(5)].map((_, i) => (
          <span key={i} style={{ color: '#FBBF24', fontSize: 17, lineHeight: 1 }}>★</span>
        ))}
      </div>

      <p style={{
        fontSize: 15, lineHeight: 1.65, marginBottom: 28,
        color: 'var(--text-dim)', fontStyle: 'italic', flex: 1,
        borderLeft: '2px solid rgba(34,211,238,0.2)', paddingLeft: 16,
      }}>
        "{text}"
      </p>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 'auto' }}>
        <div style={{
          width: 44, height: 44, borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, fontWeight: 700, color: '#02111f', flexShrink: 0,
          boxShadow: '0 0 16px -4px var(--accent-glow)',
        }}>
          {initials}
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', marginBottom: 2 }}>{name}</div>
          <div className="mono" style={{ fontSize: 11, color: 'var(--text-faint)' }}>{role}</div>
        </div>
      </div>
    </div>
  );
}

function Testimoniales() {
  const testimonials = [
    {
      initials: 'TC',
      name: 'Carlos Mendoza',
      role: 'Director, Tracto Partes La Curva',
      text: 'El agente de WhatsApp cambió completamente cómo atendemos a nuestros clientes. Ventas 24/7 sin contratar personal extra.',
    },
    {
      initials: 'BS',
      name: 'Miguel Ríos',
      role: 'Dueño, BR Studio Barbershop',
      text: 'La página quedó exactamente como la imaginé. Profesional, rápida y con reservas automáticas por WhatsApp.',
    },
  ];

  return (
    <section style={{ padding: '0 0 100px' }}>
      <div className="container">
        <div style={{ maxWidth: 720, marginBottom: 56 }}>
          <div className="tag" style={{ marginBottom: 16 }}>
            <span style={{ width: 6, height: 6, borderRadius: 2, background: 'var(--accent)' }} />
            TESTIMONIALES
          </div>
          <h2>Lo que dicen <span className="gradient-text">nuestros clientes.</span></h2>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>
      </div>

      <style>{`
        .testimonials-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
        @media (max-width: 900px) { .testimonials-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}

// ---------- Contact CTA ----------
function ContactCTA() {
  return (
    <section id="contacto" style={{ padding: '100px 0 0' }}>
      <div className="container">
        <div style={{
          position: 'relative',
          borderRadius: 24,
          border: '1px solid var(--line-strong)',
          background: 'linear-gradient(135deg, rgba(34,211,238,0.06), rgba(59,130,246,0.04), rgba(13,20,38,0.8))',
          padding: '64px 56px',
          overflow: 'hidden'
        }}>
          {/* Accents */}
          <div style={{
            position: 'absolute', top: -100, right: -100, width: 400, height: 400,
            background: 'radial-gradient(circle, rgba(34,211,238,0.15), transparent 60%)',
            pointerEvents: 'none'
          }} />
          <div style={{
            position: 'absolute', bottom: -100, left: -50, width: 300, height: 300,
            background: 'radial-gradient(circle, rgba(59,130,246,0.12), transparent 60%)',
            pointerEvents: 'none'
          }} />

          <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 48, alignItems: 'center' }} className="cta-grid">
            <div>
              <div className="tag" style={{ marginBottom: 18 }}>
                <span className="pulse-dot" />
                RESPUESTA EN · &lt; 2 HRS HÁBILES
              </div>
              <h2 style={{ marginBottom: 18 }}>
                Impulsa tu negocio <span className="gradient-text">hoy mismo.</span>
              </h2>
              <p style={{ fontSize: 17, maxWidth: 520, marginBottom: 32 }}>
                Habla con nuestro equipo. Agenda una demo, solicita una cotización o cuéntanos tu caso — te contactamos por WhatsApp o correo.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a className="wa-btn" href="https://wa.me/526183259452?text=Hola%20Axionix%2C%20quiero%20saber%20m%C3%A1s" target="_blank" rel="noopener">
                  <Icon.Whatsapp size={20} />
                  WhatsApp · +52 618 325 9452
                </a>
                <a className="btn btn-outline" href="mailto:contact@axionixmx.com" style={{ padding: '14px 20px', fontSize: 15 }}>
                  <Icon.Mail size={15} /> contact@axionixmx.com
                </a>
              </div>
            </div>

            <ContactCard />
          </div>
        </div>

        <Footer />
      </div>
      <style>{`
        @media (max-width: 860px) { .cta-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

function ContactCard() {
  return (
    <div style={{
      background: 'rgba(5,7,13,0.7)',
      backdropFilter: 'blur(14px)',
      border: '1px solid var(--line-strong)',
      borderRadius: 16,
      padding: 28,
      boxShadow: '0 20px 60px -20px rgba(0,0,0,0.5)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <div className="logo-mark" style={{ width: 32, height: 32 }} />
        <div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Axionix México</div>
          <div className="mono" style={{ fontSize: 11, color: 'var(--text-faint)' }}>Durango · Operando 24/7</div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {[
          { label: 'WhatsApp directo', value: '+52 618 325 9452', icon: <Icon.Whatsapp size={14} />, color: '#25D366' },
          { label: 'Correo de contacto', value: 'contact@axionixmx.com', icon: <Icon.Mail size={14} />, color: 'var(--accent)' },
          { label: 'Tiempo de respuesta', value: '< 2 horas hábiles', icon: <Icon.Bolt size={14} />, color: '#A78BFA' },
        ].map((r, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '10px 12px',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid var(--line)',
            borderRadius: 10
          }}>
            <div style={{ color: r.color }}>{r.icon}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11, color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{r.label}</div>
              <div className="mono" style={{ fontSize: 13, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.value}</div>
            </div>
            <Icon.Check size={14} style={{ color: r.color, opacity: 0.6 }} />
          </div>
        ))}
      </div>

      <div style={{
        marginTop: 20, padding: '10px 12px',
        borderTop: '1px dashed var(--line)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        fontSize: 11
      }}>
        <span className="mono" style={{ color: 'var(--text-faint)' }}>status.axionixmx.com</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#22d3ee' }}>
          <span className="pulse-dot" /> Todos los sistemas operativos
        </span>
      </div>
    </div>
  );
}

// ---------- Footer (enhanced) ----------
function Footer() {
  const navLinks = [
    { label: 'Plataforma', href: '#plataforma' },
    { label: 'POS', href: 'POS.html' },
    { label: 'FlowMind', href: 'FlowMind.html' },
    { label: 'Energy', href: 'Energy.html' },
    { label: 'Proyectos', href: 'Proyectos.html' },
    { label: 'Contacto', href: '#contacto' },
  ];

  return (
    <footer style={{ marginTop: 80 }}>
      {/* Top cyan gradient border */}
      <div style={{
        height: 1,
        background: 'linear-gradient(90deg, transparent 0%, var(--accent) 30%, var(--accent-2) 60%, var(--accent) 80%, transparent 100%)',
        marginBottom: 52,
      }} />

      <div className="footer-columns">
        {/* Left: brand */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <div className="logo-mark" />
            <span style={{ fontWeight: 700, fontSize: 17, letterSpacing: '-0.01em' }}>AXIONIX</span>
          </div>
          <p style={{ fontSize: 14, color: 'var(--text-faint)', maxWidth: 220, lineHeight: 1.6 }}>
            Automatiza y escala tu negocio.
          </p>
        </div>

        {/* Center: nav */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="mono" style={{ fontSize: 11, color: 'var(--text-faint)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>
            Navegación
          </div>
          {navLinks.map(l => (
            <a key={l.label} href={l.href} style={{
              fontSize: 14, color: 'var(--text-dim)', textDecoration: 'none',
              transition: 'color 0.15s ease',
            }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-dim)'}
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Right: contact */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="mono" style={{ fontSize: 11, color: 'var(--text-faint)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>
            Contacto
          </div>
          <a href="https://wa.me/526183259452" target="_blank" rel="noopener" style={{
            display: 'flex', alignItems: 'center', gap: 8,
            fontSize: 14, color: '#25D366', textDecoration: 'none',
            transition: 'opacity 0.15s ease',
          }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.8'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            <Icon.Whatsapp size={15} />
            +52 618 325 9452
          </a>
          <a href="mailto:contact@axionixmx.com" style={{
            display: 'flex', alignItems: 'center', gap: 8,
            fontSize: 14, color: 'var(--text-dim)', textDecoration: 'none',
            transition: 'color 0.15s ease',
          }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-dim)'}
          >
            <Icon.Mail size={15} />
            contact@axionixmx.com
          </a>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-faint)' }}>
            <Icon.MapPin size={14} />
            <span className="mono">Durango, MX · 24/7</span>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        borderTop: '1px solid var(--line)',
        marginTop: 40,
        paddingTop: 20,
        paddingBottom: 32,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 12,
      }}>
        <span style={{ fontSize: 12, color: 'var(--text-faint)' }}>
          © 2026 Axionix · Durango, MX. Todos los derechos reservados.
        </span>
        <div style={{ display: 'flex', gap: 20 }}>
          {['Privacidad', 'Términos'].map(label => (
            <a key={label} href="#" style={{
              fontSize: 12, color: 'var(--text-faint)', textDecoration: 'none',
              transition: 'color 0.15s ease',
            }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--text-dim)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      <style>{`
        .footer-columns {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1.2fr;
          gap: 48px;
        }
        @media (max-width: 768px) {
          .footer-columns { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 480px) {
          .footer-columns { grid-template-columns: 1fr; gap: 32px; }
        }
      `}</style>
    </footer>
  );
}

// ---------- App ----------
function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply accent tweaks via CSS vars
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--accent', tweaks.accent);
    root.style.setProperty('--accent-2', tweaks.accent2);
    // Derive glow rgba
    const hex = tweaks.accent.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    root.style.setProperty('--accent-glow', `rgba(${r}, ${g}, ${b}, 0.35)`);
  }, [tweaks.accent, tweaks.accent2]);

  return (
    <>
      <Navbar />
      <Hero />
      <Servicios />
      <PorQue />
      <CaseStrip />
      <BigStats />
      <Divisions />
      <CasosList />
      <Testimoniales />
      <ContactCTA />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Color">
          <TweakColor label="Acento primario" value={tweaks.accent} onChange={v => setTweak('accent', v)} />
          <TweakColor label="Acento secundario" value={tweaks.accent2} onChange={v => setTweak('accent2', v)} />
        </TweakSection>
        <TweakSection label="Presets">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
            {[
              { name: 'Cyan', a: '#22d3ee', b: '#3b82f6' },
              { name: 'Violeta', a: '#A78BFA', b: '#7C3AED' },
              { name: 'Verde', a: '#34D399', b: '#0EA5E9' },
              { name: 'Ámbar', a: '#FBBF24', b: '#F97316' },
              { name: 'Rosa', a: '#F472B6', b: '#8B5CF6' },
              { name: 'Lima', a: '#A3E635', b: '#22D3EE' },
            ].map(p => (
              <button key={p.name} onClick={() => { setTweak('accent', p.a); setTweak('accent2', p.b); }}
                style={{
                  padding: '8px 6px', fontSize: 11, cursor: 'pointer',
                  background: 'rgba(255,255,255,0.04)',
                  border: `1px solid ${tweaks.accent === p.a ? p.a : 'rgba(255,255,255,0.1)'}`,
                  borderRadius: 6, color: 'white',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4
                }}>
                <div style={{ display: 'flex', gap: 2 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: p.a }} />
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: p.b }} />
                </div>
                {p.name}
              </button>
            ))}
          </div>
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
