/* global React */
const { useState: useStateAP, useEffect: useEffectAP } = React;

/* =========== ABOUT =========== */
function About() {
  const caps = [
    {
      num: '01',
      tag: 'MFG',
      title: 'Self-Drilling Screw Manufacturing',
      desc: 'For roofing, solar, steel structures, cladding, timber, and industrial fastening — produced in-house from wire to finished part.',
    },
    {
      num: '02',
      tag: 'HEAT',
      title: 'Mesh Belt Furnace Heat Treatment',
      desc: 'Continuous furnace processing for fasteners and engineering components with precise atmospheric control.',
    },
    {
      num: '03',
      tag: 'QC',
      title: 'Process Control & Traceability',
      desc: 'Batch-level monitoring, inspection, and repeatable quality checks across every operation in the line.',
    },
  ];
  return (
    <section className="section" id="about">
      <div className="section-inner">
        <div className="about-head reveal">
          <div>
            <span className="eyebrow">// ABOUT_PHT</span>
            <h2 className="section-title">
              Integrated.<br/>
              <span className="accent-orange">Controlled.</span><br/>
              Precise.
            </h2>
          </div>
          <div>
            <p className="section-sub" style={{ marginBottom: 20 }}>
              Precision Heat Treaters and Engineers India Private Limited delivers a complete manufacturing and heat treatment workflow under one roof. We control every critical stage — from raw material processing to forming, heat treatment, surface finishing, quality inspection, and dispatch.
            </p>
            <p className="section-sub">
              Integrated operations improve consistency, reduce outsourcing dependency, shorten turnaround time, and ensure better process control on every batch we ship.
            </p>
          </div>
        </div>

        <div className="cap-grid">
          {caps.map((c, i) => (
            <div className="cap-card reveal" key={c.num} style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="cap-num">
                <span>{c.num} // {c.tag}</span>
                <span>◆</span>
              </div>
              <h3 className="cap-title">{c.title}</h3>
              <p className="cap-desc">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========== PRODUCTS =========== */
function Products() {
  const steps = [
    'Wire Selection', 'Heading', 'Thread Rolling', 'Drill Point Forming',
    'Heat Treatment', 'Surface Coating', 'Inspection', 'Dispatch',
  ];

  const products = [
    {
      cat: 'Roofing & Cladding',
      name: 'Hex Head Roofing Screw',
      desc: 'Designed for metal roofing sheets, cladding panels, and structural roofing applications.',
      specs: 'HEAD: Hex Washer\nWASHER: EPDM Bonded\nPOINT: Type-17 Drill\nCOAT: Class C4 Zinc',
    },
    {
      cat: 'Sheet Joining',
      name: 'Sheet-to-Sheet Stitching Screw',
      desc: 'Used for fastening thin metal sheets and overlapping roofing sheets with low-profile finish.',
      specs: 'THREAD: Fine 1.25\nPOINT: Sharp #2\nHEAD: Low-Profile Hex\nFINISH: Yellow Zinc',
    },
    {
      cat: 'Corrosion Resistance',
      name: 'Stainless / Bimetal Screw',
      desc: 'Suitable for demanding outdoor and coastal applications where corrosion is critical.',
      specs: 'BODY: SS304 / SS316\nPOINT: Hardened Carbon\nWASHER: EPDM\nSALT: 3000 hr Pass',
    },
    {
      cat: 'Timber Fixing',
      name: 'Timber Substrate Screw',
      desc: 'Engineered for fastening metal sheets or panels into timber substrates with stable pull-out.',
      specs: 'THREAD: Coarse\nPOINT: Self-Drill\nPULL-OUT: 2.4 kN avg\nDRIVE: Hex / Torx',
    },
    {
      cat: 'Multi-Purpose',
      name: 'Duo-Application Screw',
      desc: 'Built for flexible use across metal and mixed substrate applications.',
      specs: 'POINT: Optimised\nUTILITY: Metal + Timber\nDRIVE: Torx / Square\nFINISH: Galvanised',
    },
    {
      cat: 'Frames & Facades',
      name: 'Countersunk Frame Screw',
      desc: 'Used for neat flush-fit fastening in frame and facade applications.',
      specs: 'HEAD: CSK Nibs\nTHREAD: Precision\nSHEAR: 15.2 kN Nom\nFINISH: Clean Flush',
    },
  ];

  return (
    <section className="section" id="products" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="section-inner">
        <div className="reveal" style={{ marginBottom: 40 }}>
          <span className="eyebrow">// PRODUCT_RANGE</span>
          <h2 className="section-title">Self-Drilling Screw<br/>Product Range</h2>
        </div>

        <div className="process-flow reveal">
          <div className="process-track">
            {steps.map((s, i) => (
              <div className="process-step" key={s}>
                <div className="pnum">
                  <span>0{i + 1}</span>
                  <span>→</span>
                </div>
                <div className="ptitle">{s}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="product-grid">
          {products.map((p, i) => (
            <div className="product-card reveal" key={p.name} style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
              <div className="product-cat">{p.cat}</div>
              <h3 className="product-name">{p.name}</h3>
              <p className="product-desc">{p.desc}</p>
              <pre className="product-specs">{p.specs}</pre>
            </div>
          ))}
        </div>

        <div className="product-cta reveal">
          <a href="#contact" className="btn btn-primary">Request Full Specifications &amp; Pricing</a>
        </div>
      </div>
    </section>
  );
}

/* =========== HEAT TREATMENT =========== */
function HeatTreatment() {
  const procs = [
    { name: 'Hardening & Tempering', desc: 'Controlled heating and rapid cooling for required core hardness, followed by tempering for toughness.', temp: 'TEMP: 820–900°C', icon: 'H' },
    { name: 'Carbonitriding', desc: 'Diffusion of carbon and nitrogen into the steel surface for a hard, wear-resistant case.', temp: 'TEMP: 780°C · NH3/C3H8', icon: 'CN' },
    { name: 'Gas Carburizing', desc: 'Surface enrichment with carbon for components requiring high fatigue strength and impact resistance.', temp: 'TEMP: 920°C · ENDO', icon: 'C' },
    { name: 'Annealing', desc: 'Controlled heating and slow cooling to soften metals, improve machinability, and enhance ductility.', temp: 'CYCLE: Slow Cool', icon: 'A' },
    { name: 'Stress Relieving', desc: 'Reduction of internal residual stresses caused by machining, welding, or cold working processes.', temp: 'TEMP: 550–650°C', icon: 'SR' },
    { name: 'Normalizing', desc: 'Heating to high temperature followed by air cooling to create a uniform grain structure.', temp: 'GRAIN: G7+', icon: 'N' },
  ];

  const zones = [
    {
      key: 'preheat', label: 'PREHEAT', temp: '450°C',
      detail: <><strong>Preheat zone</strong> — Removes moisture and prepares parts for uniform heating, eliminating thermal shock as components enter the high-temperature regions of the furnace.</>,
    },
    {
      key: 'carb', label: 'CARBURIZE', temp: '780°C',
      detail: <><strong>Carburize zone</strong> — Enhances surface carbon potential for improved case depth, increasing wear resistance and surface hardness while maintaining a ductile core.</>,
    },
    {
      key: 'harden', label: 'HARDEN', temp: '920°C',
      detail: <><strong>Harden zone</strong> — Achieves required hardness and mechanical strength via controlled austenitisation, the critical metallurgical transformation step.</>,
    },
    {
      key: 'quench', label: 'QUENCH', temp: '60°C',
      detail: <><strong>Quench zone</strong> — Rapid cooling to lock in desired material properties through controlled oil or polymer bath immersion.</>,
    },
  ];
  const [active, setActive] = useStateAP(2);

  return (
    <section className="section" id="heat-treatment" style={{ borderTop: '1px solid var(--border)', background: 'linear-gradient(180deg, var(--bg), color-mix(in srgb, var(--orange) 4%, var(--bg)))' }}>
      <div className="section-inner">
        <div className="reveal" style={{ marginBottom: 40 }}>
          <span className="eyebrow" style={{ color: 'var(--orange)' }}>
            <span style={{ width: 28, height: 1, background: 'var(--orange)', display: 'inline-block' }}></span>
            // FURNACE_OPS
          </span>
          <h2 className="section-title">In-House <span className="accent-orange">Heat Treatment</span><br/>Capability</h2>
        </div>

        <div className="ht-grid">
          {procs.map((p, i) => (
            <div className="ht-card reveal" key={p.name} style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
              <div className="ht-icon mono" style={{ fontWeight: 700, fontSize: 13 }}>{p.icon}</div>
              <h3 className="ht-name">{p.name}</h3>
              <p className="ht-desc">{p.desc}</p>
              <div className="ht-temp">{p.temp}</div>
            </div>
          ))}
        </div>

        <div className="furnace reveal">
          <div className="furnace-head">
            <div>
              <h3>Mesh Belt Furnace — Process Visualisation</h3>
              <div className="mono" style={{ fontSize: 11, color: 'var(--text-mute)', letterSpacing: '0.1em', marginTop: 6 }}>
                CLICK A ZONE TO INSPECT
              </div>
            </div>
            <div className="status"><span className="dot"></span> SYSTEM ACTIVE</div>
          </div>

          <div className="furnace-zones">
            {zones.map((z, i) => (
              <div
                key={z.key}
                className={`fzone ${active === i ? 'active' : ''}`}
                onClick={() => setActive(i)}
              >
                <div className="fzone-label">{z.label}</div>
                <div className="fzone-temp">{z.temp}</div>
                <div className="fzone-glow"></div>
              </div>
            ))}
            <div className="belt">
              <div className="belt-part"></div>
              <div className="belt-part"></div>
              <div className="belt-part"></div>
              <div className="belt-part"></div>
            </div>
          </div>
          <div className="fzone-detail">{zones[active].detail}</div>
        </div>

        <div className="reveal">
          <h3 style={{ fontFamily: 'Syne', fontSize: 20, marginBottom: 18, fontWeight: 700 }}>Furnace Specifications</h3>
          <table className="furnace-table">
            <thead>
              <tr>
                <th>Specification</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Furnace Type</td><td>Mesh Belt Furnace</td></tr>
              <tr><td>Max Temperature</td><td><span className="accent-orange mono">950°C</span></td></tr>
              <tr><td>Processes</td><td>Hardening, Tempering, Carbonitriding, Carburizing</td></tr>
              <tr><td>Suitable Components</td><td>Fasteners and engineering parts</td></tr>
              <tr><td>Control</td><td>Batch monitoring and process traceability</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { About, Products, HeatTreatment });
