/* global React */
const { useState: useStateQI } = React;

/* =========== QUALITY =========== */
function Quality() {
  const items = [
    {
      icon: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>),
      name: 'Hardness Testing',
      desc: 'Verifies core and surface hardness after heat treatment via Rockwell and Vickers methods.',
    },
    {
      icon: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/></svg>),
      name: 'Torque & Drive',
      desc: 'Ensures drive strength and installation reliability across recommended torque ranges.',
    },
    {
      icon: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 22V12M12 12L4 8M12 12l8-4M4 8v8l8 4M20 8v8l-8 4M4 8l8-4 8 4"/></svg>),
      name: 'Drill-Point Performance',
      desc: 'Confirms drilling speed, penetration, and point durability against representative substrates.',
    },
    {
      icon: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"/><path d="M8 16l4 4 4-4M12 12v8"/></svg>),
      name: 'Salt Spray & Coating',
      desc: 'Supports corrosion resistance validation per ASTM B117 across coating classes.',
    },
    {
      icon: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18"/><path d="M3 9h18M9 3v18"/></svg>),
      name: 'Dimensional Inspection',
      desc: 'Checks head, thread, length, washer, and point accuracy against drawing tolerances.',
    },
    {
      icon: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 6h18M3 12h18M3 18h18M6 4v4M10 4v4M14 4v4M18 4v4"/></svg>),
      name: 'Batch Traceability',
      desc: 'Maintains inspection and processing history with unique batch identifiers and certificates.',
    },
  ];

  return (
    <section className="section" id="quality" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="section-inner">
        <div className="reveal" style={{ marginBottom: 40 }}>
          <span className="eyebrow">// QC_PIPELINE</span>
          <h2 className="section-title">Quality Built Into<br/>Every <span className="accent-blue">Batch</span></h2>
        </div>
        <div className="quality-grid">
          {items.map((q, i) => (
            <div className="q-card reveal" key={q.name} style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
              <div className="q-icon">{q.icon}</div>
              <h3 className="q-name">{q.name}</h3>
              <p className="q-desc">{q.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========== INDUSTRIES =========== */
function Industries() {
  const inds = [
    {
      n: 'Roofing & Cladding',
      d: 'Sheet roofing, profiled cladding, structural systems',
      img: 'https://images.unsplash.com/photo-1632154528842-be5da39146b4?w=700&h=900&fit=crop&q=80&auto=format',
    },
    {
      n: 'Solar & Energy',
      d: 'PV mounting structures, ground-mount, rooftop',
      img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=700&h=900&fit=crop&q=80&auto=format',
    },
    {
      n: 'Steel Buildings',
      d: 'PEB, industrial sheds, warehouses, structural fasteners',
      img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=700&h=900&fit=crop&q=80&auto=format',
    },
    {
      n: 'HVAC & Appliances',
      d: 'Ducting, panel assembly, equipment fastening',
      img: 'https://images.unsplash.com/photo-1581094289810-adf5d25690e3?w=700&h=900&fit=crop&q=80&auto=format',
    },
    {
      n: 'Windows & Facades',
      d: 'Cladding, curtain walls, frames, flush fits',
      img: 'https://images.unsplash.com/photo-1545158535-c3f7168c28b6?w=700&h=900&fit=crop&q=80&auto=format',
    },
    {
      n: 'Industrial Fabrication',
      d: 'Process equipment, fabrication shops, OEM supply',
      img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=700&h=900&fit=crop&q=80&auto=format',
    },
    {
      n: 'Fibre Cement',
      d: 'Board fixing into metal and timber substrates',
      img: 'https://images.unsplash.com/photo-1517089596392-fb9a9033e05b?w=700&h=900&fit=crop&q=80&auto=format',
    },
    {
      n: 'Heat Treatment Services',
      d: 'Mesh belt processing for external fasteners & parts',
      img: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=700&h=900&fit=crop&q=80&auto=format',
    },
  ];

  const onImgError = (e) => {
    // Hide broken image so the dark gradient placeholder shows through
    e.currentTarget.style.opacity = '0';
  };

  return (
    <section className="section" id="industries" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="section-inner">
        <div className="reveal" style={{ marginBottom: 40 }}>
          <span className="eyebrow">// SECTORS_SERVED</span>
          <h2 className="section-title">Industries We Serve</h2>
        </div>
        <div className="ind-grid">
          {inds.map((x, i) => (
            <div className="ind-card reveal" key={x.n} style={{ transitionDelay: `${(i % 4) * 70}ms` }}>
              <img className="ind-img" src={x.img} alt={x.n} loading="lazy" onError={onImgError} />
              <div className="ind-overlay"></div>
              <div className="ind-num">0{i + 1}</div>
              <div className="ind-content">
                <h3 className="ind-name">{x.n}</h3>
                <p className="ind-desc">{x.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========== WHY US =========== */
function WhyUs() {
  const reasons = [
    { n: '01', t: 'Integrated Production', d: 'Manufacturing and heat treatment under one roof — no third-party hand-offs between critical stages.' },
    { n: '02', t: 'Better Process Control', d: 'Reduced outsourcing dependency, improved batch consistency, and clearer accountability across the line.' },
    { n: '03', t: 'Application-Focused Fasteners', d: 'Product lines purpose-designed for roofing, solar, steel, timber, and industrial fastening needs.' },
    { n: '04', t: 'Quality-Driven Dispatch', d: 'Inspection-focused workflow from raw material through to delivery — nothing leaves without verification.' },
  ];

  return (
    <section className="section" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="section-inner">
        <div className="reveal" style={{ marginBottom: 50 }}>
          <span className="eyebrow">// VALUE_PROP</span>
          <h2 className="section-title">Why Choose <br/>Precision Heat Treaters?</h2>
        </div>

        <div className="why-grid reveal">
          {reasons.map((r) => (
            <div className="why-item" key={r.n}>
              <div className="why-num">{r.n}</div>
              <div className="why-content">
                <h3>{r.t}</h3>
                <p>{r.d}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="accent-blocks reveal">
          <div className="accent-block orange">
            <h3>Fastener + Furnace = Zero Compromise</h3>
            <p>Because critical strength and performance stages are controlled in-house. From wire spool to dispatched batch, the metallurgy never leaves our line.</p>
          </div>
          <div className="accent-block blue">
            <h3>Process Data, Not Just Samples</h3>
            <p>Every batch can be supported by process-focused inspection and traceability — full visibility of what happened, when, and at what temperature.</p>
          </div>
        </div>

        <div className="testimonial reveal">
          Precision in fastening starts long before installation. It starts with controlled manufacturing, reliable heat treatment, and inspection at every critical stage.
        </div>
      </div>
    </section>
  );
}

/* =========== CONTACT =========== */
function Contact() {
  const [form, setForm] = useStateQI({
    name: '', company: '', email: '', phone: '', type: 'Hex Roofing Screws', requirements: '',
  });
  const [submitted, setSubmitted] = useStateQI(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section" id="contact" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="section-inner">
        <div className="reveal" style={{ marginBottom: 20 }}>
          <span className="eyebrow">// GET_IN_TOUCH</span>
          <h2 className="section-title">Request a <span className="accent-orange">Quote</span></h2>
          <p className="section-sub" style={{ marginTop: 18 }}>
            Tell us about your specification — material, head type, drill point, coating, quantities. We'll get back within one business day.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info reveal">
            <h3>Company Details</h3>
            <div className="contact-row">
              <div className="ic">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>
              </div>
              <div>
                <div className="info-key">Company</div>
                <div className="info-val">Precision Heat Treaters and Engineers India Private Limited</div>
              </div>
            </div>
            <div className="contact-row">
              <div className="ic">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 4h16v16H4z"/><path d="M4 4l8 8 8-8"/></svg>
              </div>
              <div>
                <div className="info-key">Email</div>
                <div className="info-val mono">enquiry@precisionheattreaters.in</div>
              </div>
            </div>
            <div className="contact-row">
              <div className="ic">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z"/></svg>
              </div>
              <div>
                <div className="info-key">Phone</div>
                <div className="info-val mono">+91 — XXX XXX XXXX</div>
              </div>
            </div>
            <div className="contact-row">
              <div className="ic">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div>
                <div className="info-key">Location</div>
                <div className="info-val">India · Plant + Heat Treatment Facility</div>
              </div>
            </div>

            <div style={{ marginTop: 30, paddingTop: 26, borderTop: '1px solid var(--border)' }}>
              <div className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: 'var(--text-mute)', marginBottom: 12 }}>// OPERATING_HOURS</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: 'var(--text-dim)', padding: '6px 0' }}><span>Mon — Sat</span><span className="mono">09:00 — 19:00 IST</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: 'var(--text-dim)', padding: '6px 0' }}><span>Sun</span><span className="mono">By Appointment</span></div>
            </div>
          </div>

          <form className="contact-form reveal" onSubmit={submit}>
            <h3>RFQ Form</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Name *</label>
                <input required value={form.name} onChange={update('name')} placeholder="Your name" />
              </div>
              <div className="form-group">
                <label>Company *</label>
                <input required value={form.company} onChange={update('company')} placeholder="Company name" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Email *</label>
                <input required type="email" value={form.email} onChange={update('email')} placeholder="you@company.com" />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input value={form.phone} onChange={update('phone')} placeholder="+91 ..." />
              </div>
            </div>
            <div className="form-group">
              <label>Enquiry Type *</label>
              <select required value={form.type} onChange={update('type')}>
                <option>Hex Roofing Screws</option>
                <option>Stitching Screws</option>
                <option>Bimetal Screws</option>
                <option>Timber Screws</option>
                <option>Heat Treatment Service</option>
                <option>Bulk Order</option>
                <option>Custom Requirement</option>
              </select>
            </div>
            <div className="form-group">
              <label>Requirements</label>
              <textarea value={form.requirements} onChange={update('requirements')} placeholder="Specs, quantity, coating, delivery target..." />
            </div>
            <button type="submit" className={`form-submit ${submitted ? 'success' : ''}`}>
              {submitted ? '✓ Enquiry Submitted Successfully' : 'Submit Enquiry'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* =========== FOOTER =========== */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-col">
          <div className="nav-logo" style={{ marginBottom: 16 }}>
            <span className="nav-logo-mark"></span>
            <span style={{ fontFamily: 'Syne', fontSize: 14, letterSpacing: '0.05em', textTransform: 'uppercase', fontWeight: 700 }}>Precision Heat Treaters</span>
          </div>
          <div className="footer-tag">
            Self-drilling screws and heat treatment under one roof. Wire to finished product, controlled in-house with batch-level traceability.
          </div>
        </div>
        <div className="footer-col">
          <h4>Products</h4>
          <ul>
            <li>Hex Roofing Screws</li>
            <li>Stitching Screws</li>
            <li>Bimetal Screws</li>
            <li>Timber Screws</li>
            <li>Countersunk Screws</li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Heat Treatment</h4>
          <ul>
            <li>Hardening &amp; Tempering</li>
            <li>Carbonitriding</li>
            <li>Gas Carburizing</li>
            <li>Annealing</li>
            <li>Stress Relieving</li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li>About</li>
            <li>Quality</li>
            <li>Industries</li>
            <li>Contact</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        © 2026 PRECISION HEAT TREATERS AND ENGINEERS INDIA PRIVATE LIMITED · ALL RIGHTS RESERVED
      </div>
    </footer>
  );
}

Object.assign(window, { Quality, Industries, WhyUs, Contact, Footer });
