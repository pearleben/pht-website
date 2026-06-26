/* global React */
const { useState, useEffect, useRef } = React;

/* =========== Custom Cursor =========== */
function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
    };
    const enter = (e) => {
      const t = e.target;
      if (!t.closest) return;
      if (t.closest('a, button, .product-card, .ht-card, .ind-card, .q-card, .cap-card, .fzone, input, textarea, select')) {
        ringRef.current?.classList.add('hover');
      }
    };
    const leave = (e) => {
      const t = e.target;
      if (!t.closest) return;
      if (t.closest('a, button, .product-card, .ht-card, .ind-card, .q-card, .cap-card, .fzone, input, textarea, select')) {
        ringRef.current?.classList.remove('hover');
      }
    };
    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', enter);
    document.addEventListener('mouseout', leave);

    let rafId;
    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.18;
      ring.current.y += (pos.current.y - ring.current.y) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };
    animate();
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', enter);
      document.removeEventListener('mouseout', leave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring"></div>
      <div ref={dotRef} className="cursor-dot"></div>
    </>
  );
}

/* =========== WebGL Chromatic Shader BG =========== */
/* global THREE */
function WebGLShader() {
  const canvasRef = useRef(null);
  const refsObj   = useRef({ scene:null, camera:null, renderer:null, mesh:null, uniforms:null, animationId:null });

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const r      = refsObj.current;

    const vertexShader = `
      attribute vec3 position;
      void main() { gl_Position = vec4(position, 1.0); }
    `;
    const fragmentShader = `
      precision highp float;
      uniform vec2  resolution;
      uniform float time;
      uniform float xScale;
      uniform float yScale;
      uniform float distortion;
      void main() {
        vec2  p  = (gl_FragCoord.xy * 2.0 - resolution) / min(resolution.x, resolution.y);
        float d  = length(p) * distortion;
        float rx = p.x * (1.0 + d);
        float gx = p.x;
        float bx = p.x * (1.0 - d);
        float rv = 0.05 / abs(p.y + sin((rx + time) * xScale) * yScale);
        float gv = 0.05 / abs(p.y + sin((gx + time) * xScale) * yScale);
        float bv = 0.05 / abs(p.y + sin((bx + time) * xScale) * yScale);
        gl_FragColor = vec4(rv, gv, bv, 1.0);
      }
    `;

    r.scene    = new THREE.Scene();
    r.renderer = new THREE.WebGLRenderer({ canvas });
    r.renderer.setPixelRatio(window.devicePixelRatio);
    r.renderer.setClearColor(new THREE.Color(0x000000));
    r.camera   = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, -1);
    r.uniforms = {
      resolution: { value: [window.innerWidth, window.innerHeight] },
      time:       { value: 0.0 },
      xScale:     { value: 1.0 },
      yScale:     { value: 0.5 },
      distortion: { value: 0.05 },
    };

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(
      new Float32Array([-1,-1,0, 1,-1,0, -1,1,0, 1,-1,0, -1,1,0, 1,1,0]), 3
    ));
    r.mesh = new THREE.Mesh(geo, new THREE.RawShaderMaterial({
      vertexShader, fragmentShader, uniforms: r.uniforms, side: THREE.DoubleSide,
    }));
    r.scene.add(r.mesh);

    const onResize = () => {
      if (!r.renderer || !r.uniforms) return;
      r.renderer.setSize(window.innerWidth, window.innerHeight, false);
      r.uniforms.resolution.value = [window.innerWidth, window.innerHeight];
    };
    onResize();

    const tick = () => {
      if (r.uniforms) r.uniforms.time.value += 0.01;
      if (r.renderer && r.scene && r.camera) r.renderer.render(r.scene, r.camera);
      r.animationId = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener('resize', onResize);

    return () => {
      if (r.animationId) cancelAnimationFrame(r.animationId);
      window.removeEventListener('resize', onResize);
      if (r.mesh) { r.scene.remove(r.mesh); r.mesh.geometry.dispose(); if (r.mesh.material) r.mesh.material.dispose(); }
      if (r.renderer) r.renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} id="hero-canvas" style={{ position:'absolute', inset:0, width:'100%', height:'100%', display:'block', opacity:0.7 }} />;
}

/* =========== Glass Filter (hidden SVG for backdrop-filter) =========== */
function GlassFilter() {
  return (
    <svg style={{ display:'none' }}>
      <defs>
        <filter id="container-glass" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.05 0.05" numOctaves="1" seed="1" result="turbulence" />
          <feGaussianBlur in="turbulence" stdDeviation="2" result="blurredNoise" />
          <feDisplacementMap in="SourceGraphic" in2="blurredNoise" scale="70" xChannelSelector="R" yChannelSelector="B" result="displaced" />
          <feGaussianBlur in="displaced" stdDeviation="4" result="finalBlur" />
          <feComposite in="finalBlur" in2="finalBlur" operator="over" />
        </filter>
      </defs>
    </svg>
  );
}

/* =========== Reveal hook =========== */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

/* =========== NAV =========== */
function Nav({ theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('about');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const sections = ['about', 'products', 'heat-treatment', 'quality', 'industries', 'contact'];
      const y = window.scrollY + 120;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= y) { setActive(sections[i]); break; }
      }
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    ['About', 'about'],
    ['Products', 'products'],
    ['Heat Treatment', 'heat-treatment'],
    ['Quality', 'quality'],
    ['Industries', 'industries'],
    ['Contact', 'contact'],
  ];

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''} ${open ? 'open' : ''}`}>
      <a href="#top" className="nav-logo" style={{ textDecoration: 'none', color: 'inherit' }}>
        <span className="nav-logo-mark"></span>
        <span>Precision Heat Treaters</span>
      </a>
      <ul className="nav-links">
        {links.map(([label, id]) => (
          <li key={id}>
            <a
              className={`nav-link ${active === id ? 'active' : ''}`}
              href={`#${id}`}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
      <div className="nav-right">
        <a href="#contact" className="btn-quote btn-nav-liquid" onClick={() => setOpen(false)}>Request Quote</a>
        <button
          className="theme-toggle"
          aria-label="Toggle theme"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          {theme === 'dark' ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          )}
        </button>
        <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Menu">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open
              ? <path d="M18 6L6 18M6 6l12 12"/>
              : <><path d="M3 6h18"/><path d="M3 12h18"/><path d="M3 18h18"/></>
            }
          </svg>
        </button>
      </div>
    </nav>
  );
}

/* =========== Screw SVGs =========== */
function ScrewSVG({ variant }) {
  // Generic technical screw illustration; details change per variant
  const heads = {
    hex: (
      <g>
        <polygon points="60,40 100,55 100,95 60,110 20,95 20,55" fill="url(#metalGrad)" stroke="var(--orange)" strokeWidth="1"/>
        <polygon points="60,50 90,60 90,90 60,100 30,90 30,60" fill="none" stroke="var(--orange)" strokeWidth="0.5" opacity="0.5"/>
        <circle cx="60" cy="75" r="3" fill="var(--orange)"/>
        <ellipse cx="60" cy="115" rx="44" ry="6" fill="var(--surface-3)" stroke="var(--border-strong)" strokeWidth="0.5"/>
      </g>
    ),
    stitch: (
      <g>
        <polygon points="60,45 95,55 95,95 60,105 25,95 25,55" fill="url(#metalGrad)" stroke="var(--orange)" strokeWidth="1"/>
        <rect x="40" y="65" width="40" height="6" fill="var(--orange)" opacity="0.5"/>
        <rect x="40" y="80" width="40" height="6" fill="var(--orange)" opacity="0.5"/>
      </g>
    ),
    bimetal: (
      <g>
        <polygon points="60,40 100,55 100,95 60,110 20,95 20,55" fill="url(#metalGrad2)" stroke="var(--blue)" strokeWidth="1"/>
        <circle cx="60" cy="75" r="6" fill="none" stroke="var(--blue)" strokeWidth="1.5"/>
        <line x1="54" y1="75" x2="66" y2="75" stroke="var(--blue)" strokeWidth="1.5"/>
        <line x1="60" y1="69" x2="60" y2="81" stroke="var(--blue)" strokeWidth="1.5"/>
      </g>
    ),
    timber: (
      <g>
        <circle cx="60" cy="75" r="40" fill="url(#metalGrad)" stroke="var(--orange)" strokeWidth="1"/>
        <line x1="60" y1="40" x2="60" y2="110" stroke="var(--orange)" strokeWidth="1.5"/>
        <line x1="40" y1="60" x2="80" y2="90" stroke="var(--orange)" strokeWidth="1"/>
        <line x1="80" y1="60" x2="40" y2="90" stroke="var(--orange)" strokeWidth="1"/>
      </g>
    ),
  };

  return (
    <svg className="screw-svg" viewBox="0 0 120 420" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="metalGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4a4d54" />
          <stop offset="50%" stopColor="#7a7d84" />
          <stop offset="100%" stopColor="#3a3d44" />
        </linearGradient>
        <linearGradient id="metalGrad2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3"/>
          <stop offset="50%" stopColor="#7a7d84" />
          <stop offset="100%" stopColor="#1e40af" stopOpacity="0.3"/>
        </linearGradient>
        <linearGradient id="shankGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a3d44" />
          <stop offset="50%" stopColor="#9094a0" />
          <stop offset="100%" stopColor="#2c2f36" />
        </linearGradient>
      </defs>
      {/* head */}
      {heads[variant]}
      {/* washer for hex/stitch */}
      {(variant === 'hex' || variant === 'bimetal') && (
        <ellipse cx="60" cy="125" rx="42" ry="5" fill="#1a1c20" stroke="var(--border-strong)" strokeWidth="0.5"/>
      )}
      {/* shank */}
      <rect x="48" y="125" width="24" height="220" fill="url(#shankGrad)" />
      {/* threads */}
      {Array.from({ length: 22 }).map((_, i) => (
        <g key={i}>
          <line x1="46" y1={140 + i * 9} x2="74" y2={144 + i * 9} stroke="#22252b" strokeWidth="2"/>
          <line x1="46" y1={142 + i * 9} x2="74" y2={146 + i * 9} stroke="#8a8d94" strokeWidth="0.8"/>
        </g>
      ))}
      {/* drill point */}
      <polygon points="48,345 72,345 60,400" fill="url(#shankGrad)" stroke="var(--orange)" strokeWidth="0.8"/>
      <polygon points="50,346 70,346 60,358" fill="var(--orange)" opacity="0.4"/>
      {/* measurement annotation */}
      <line x1="92" y1="125" x2="92" y2="400" stroke="var(--orange)" strokeWidth="0.5" strokeDasharray="2,2"/>
      <line x1="88" y1="125" x2="96" y2="125" stroke="var(--orange)" strokeWidth="0.5"/>
      <line x1="88" y1="400" x2="96" y2="400" stroke="var(--orange)" strokeWidth="0.5"/>
      <text x="100" y="265" fill="var(--orange)" fontSize="9" fontFamily="JetBrains Mono">L</text>
    </svg>
  );
}

/* =========== HERO =========== */
function Hero() {
  const tabs = [
    {
      id: 'hex', label: 'Hex Roofing',
      specs: [
        ['Head Type', 'Hex Washer'],
        ['Material', 'C1022 Carbon'],
        ['Drill Point', 'Type-17'],
        ['Coating', 'Class C4 Zn'],
        ['Application', 'Metal Roofing'],
      ],
    },
    {
      id: 'stitch', label: 'Stitching',
      specs: [
        ['Head Type', 'Hex Slim'],
        ['Material', 'C1022 Carbon'],
        ['Drill Point', 'Sharp #2'],
        ['Coating', 'Yellow Passivate'],
        ['Application', 'Sheet Overlap'],
      ],
    },
    {
      id: 'bimetal', label: 'Bimetal',
      specs: [
        ['Head Type', 'Hex Washer'],
        ['Material', 'SS304 / C1022'],
        ['Drill Point', 'Hardened Carbon'],
        ['Coating', 'Bimetal Weld'],
        ['Application', 'Coastal / Marine'],
      ],
    },
    {
      id: 'timber', label: 'Timber',
      specs: [
        ['Head Type', 'Hex / Pancake'],
        ['Material', 'C1022 Carbon'],
        ['Drill Point', 'Self-Drill'],
        ['Coating', 'Class C3 Zn'],
        ['Application', 'Timber Substrate'],
      ],
    },
  ];
  const [active, setActive] = useState(0);
  const t = tabs[active];

  return (
    <section className="hero" id="top">
      <WebGLShader />
      <div className="hero-grid"></div>
      <div className="hero-inner">
        <div className="hero-left">
          <div className="hero-eyebrow">
            <span className="dot"></span>
            <span>Integrated Manufacturing · Heat Treatment · India</span>
          </div>
          <h1 className="hero-headline">
            <span className="line">Self-Drilling Screws</span>
            <span className="line"><span className="accent-orange">&amp; Heat</span> Treatment</span>
            <span className="line"><span className="accent-blue">Under</span> One Roof.</span>
          </h1>
          <p className="hero-sub">
            From wire to finished fastener, we manufacture, heat treat, inspect, and deliver precision fastening solutions for roofing, solar, steel buildings, fabrication, and industrial applications.
          </p>
          <div className="hero-ctas">
            <a href="#contact" className="btn btn-liquid">Request Quote</a>
            <a href="#products" className="btn btn-liquid">Explore Capabilities</a>
          </div>
        </div>

        <div className="showcase">
          <div className="showcase-header">
            <span>PHT.SHOWCASE / v2</span>
            <span className="live"><span className="dot"></span> LIVE PREVIEW</span>
          </div>
          <div className="showcase-tabs">
            {tabs.map((tab, i) => (
              <button
                key={tab.id}
                className={`showcase-tab ${i === active ? 'active' : ''}`}
                onClick={() => setActive(i)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="showcase-body">
            <div className="screw-stage">
              <ScrewSVG variant={t.id} />
            </div>
            <div className="specs-panel">
              <h4>// SPEC_READOUT</h4>
              {t.specs.map(([k, v]) => (
                <div className="spec-row" key={k}>
                  <span className="spec-key">{k}</span>
                  <span className="spec-val">{v}</span>
                </div>
              ))}
              <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px dashed var(--border)' }}>
                <div className="spec-row">
                  <span className="spec-key">STATUS</span>
                  <span className="spec-val" style={{ color: 'var(--orange)' }}>● IN-STOCK</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========== MARQUEE =========== */
function Marquee() {
  const items = [
    'Self-Drilling Screws', 'Mesh Belt Furnace', 'Hardening & Tempering',
    'Carbonitriding', 'Roofing Fasteners', 'Solar Mounting',
    'Gas Carburizing', 'In-House Heat Treatment',
    'Wire to Finished Product', 'EPDM Washers',
  ];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {[...items, ...items].map((it, i) => (
          <span className="marquee-item" key={i}>{it}</span>
        ))}
      </div>
    </div>
  );
}

/* =========== STATS =========== */
function Counter({ target, suffix = '', text = false, duration = 1600 }) {
  const [val, setVal] = useState(text ? target : 0);
  const ref = useRef(null);
  useEffect(() => {
    if (text) return;
    const el = ref.current;
    if (!el) return;
    let started = false;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started) {
          started = true;
          const t0 = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now - t0) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.floor(target * eased));
            if (p < 1) requestAnimationFrame(tick);
            else setVal(target);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [target, duration, text]);
  return <span ref={ref}>{val}{suffix}</span>;
}

function Stats() {
  return (
    <section className="stats reveal">
      <div className="stats-grid">
        <div className="stat">
          <div className="stat-num"><Counter target={100} /><span className="unit">%</span></div>
          <div className="stat-label">In-House Manufacturing</div>
        </div>
        <div className="stat">
          <div className="stat-num"><Counter target={8} /><span className="unit">+</span></div>
          <div className="stat-label">Product Series</div>
        </div>
        <div className="stat">
          <div className="stat-num"><Counter target={950} /><span className="unit">°C</span></div>
          <div className="stat-label">Max Furnace Temp</div>
        </div>
        <div className="stat">
          <div className="stat-num mono" style={{ fontFamily: 'Syne' }}>C2–C4</div>
          <div className="stat-label">Corrosion Class Coverage</div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, {
  CustomCursor, useReveal, Nav, Hero, Marquee, Stats, WebGLShader, GlassFilter,
});
