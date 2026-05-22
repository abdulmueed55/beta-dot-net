import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { services, work, team, testimonials, countries } from './data.js';

function usePathname() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  return [path, setPath];
}

function navigate(to, setPath) {
  window.history.pushState({}, '', to);
  setPath(to);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function Link({ to, children, className = '', setPath, onClick, ...props }) {
  return (
    <a
      href={to}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        onClick?.(e);
        navigate(to, setPath);
      }}
      {...props}
    >
      {children}
    </a>
  );
}

function Preloader() {
  const [done, setDone] = useState(false);
  const [percent, setPercent] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setPercent((p) => Math.min(100, p + Math.ceil(Math.random() * 9))), 58);
    const close = setTimeout(() => setDone(true), 1550);
    return () => { clearInterval(timer); clearTimeout(close); };
  }, []);
  return (
    <div className={`preloader ${done ? 'is-hidden' : ''}`}>
      <div className="loader-map" />
      <div className="loader-orbit"><span /><span /><span /></div>
      <div className="loader-panel">
        <div className="loader-mark">β.</div>
        <h2>Beta Dot Net</h2>
        <p>Building premium digital command system</p>
        <div className="loader-bar"><i style={{ width: `${Math.min(percent,100)}%` }} /></div>
        <strong>{String(Math.min(percent,100)).padStart(2, '0')}%</strong>
      </div>
    </div>
  );
}

function Shell({ children, path, setPath }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('bdn-react-theme') || 'dark');
  const [menu, setMenu] = useState(false);
  const [progress, setProgress] = useState(0);
  const cursorRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('bdn-react-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [path]);

  useEffect(() => {
    let mx = 0, my = 0, ox = 0, oy = 0;
    const move = (e) => { mx = e.clientX; my = e.clientY; if (dotRef.current) { dotRef.current.style.left = mx + 'px'; dotRef.current.style.top = my + 'px'; } };
    const loop = () => { ox += (mx - ox) * .08; oy += (my - oy) * .08; if (cursorRef.current) { cursorRef.current.style.left = ox + 'px'; cursorRef.current.style.top = oy + 'px'; } requestAnimationFrame(loop); };
    window.addEventListener('pointermove', move, { passive: true });
    loop();
    return () => window.removeEventListener('pointermove', move);
  }, []);

  useEffect(() => {
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('in-view'); reveal.unobserve(entry.target); } });
    }, { threshold: .14, rootMargin: '0px 0px -80px 0px' });
    document.querySelectorAll('.reveal, .stagger-item, .motion-card').forEach((el) => reveal.observe(el));
    return () => reveal.disconnect();
  }, [path]);

  const nav = [
    ['/', 'Home'], ['/services', 'Services'], ['/work', 'Work'], ['/team', 'Team'], ['/contact', 'Contact']
  ];

  return (
    <>
      <Preloader />
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <div className="page-bg"><span /><span /><span /></div>
      <div className="cursor-orb" ref={cursorRef} /><div className="cursor-dot" ref={dotRef} />
      <header className={`site-header ${menu ? 'menu-open' : ''}`}>
        <Link to="/" setPath={setPath} className="brand magnetic" onClick={() => setMenu(false)}>
          <span className="brand-mark">β.</span>
          <span><b>Beta Dot Net</b><small>Creative-Tech Agency</small></span>
        </Link>
        <nav className="nav">
          {nav.map(([to, label]) => <Link key={to} to={to} setPath={setPath} onClick={() => setMenu(false)} className={path === to ? 'active' : ''}>{label}</Link>)}
        </nav>
        <div className="header-actions">
          <button className="theme-toggle magnetic" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">{theme === 'dark' ? '☾' : '☀'}</button>
          <Link to="/contact" setPath={setPath} className="header-cta magnetic">Start Project</Link>
          <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenu(!menu)}><span /><span /><span /></button>
        </div>
      </header>
      <main>{children}</main>
      <Footer setPath={setPath} />
    </>
  );
}

function Footer({ setPath }) {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand"><span>β.</span><b>Beta Dot Net</b></div>
          <p>Premium creative-tech agency for websites, branding, video, SEO, automation, marketing and complete growth systems.</p>
        </div>
        <div><h4>Explore</h4><Link to="/services" setPath={setPath}>Services</Link><Link to="/work" setPath={setPath}>Work</Link><Link to="/team" setPath={setPath}>Team</Link></div>
        <div><h4>Services</h4><Link to="/services/web-development" setPath={setPath}>Web Development</Link><Link to="/services/video-motion" setPath={setPath}>Video Editing</Link><Link to="/services/automation-crm" setPath={setPath}>Automation</Link></div>
        <div><h4>Contact</h4><a href="mailto:abdulmueed5666@gmail.com">abdulmueed5666@gmail.com</a><a href="tel:+923159242015">+92 315 9242015</a><Link to="/contact" setPath={setPath}>Book a Project Call</Link></div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Beta Dot Net. Connecting Ideas, Creating Futures.</div>
    </footer>
  );
}

function Hero({ setPath }) {
  return (
    <section className="hero section">
      <div className="hero-grid-lines" />
      <div className="container hero-layout">
        <div className="hero-copy reveal">
          <span className="eyebrow"><i /> Award-level digital agency</span>
          <h1>We create digital systems that make brands impossible to ignore.</h1>
          <p>Beta Dot Net delivers everything a modern client needs: websites, branding, graphics, video editing, SEO, marketing, automation, funnels and long-term digital support.</p>
          <div className="hero-actions">
            <Link to="/contact" setPath={setPath} className="btn btn-primary magnetic">Start Your Project <span>↗</span></Link>
            <Link to="/work" setPath={setPath} className="btn btn-ghost magnetic">View Work</Link>
          </div>
          <div className="metric-row">
            <Counter value={90} label="Projects Delivered" />
            <Counter value={12} label="Digital Services" />
            <Counter value={8} label="Countries Reached" />
          </div>
        </div>
        <div className="hero-visual reveal delay-1">
          <div className="command-orbit motion-card">
            <span>WEB</span><span>BRAND</span><span>VIDEO</span><span>SEO</span><span>CRM</span><span>ADS</span>
            <div className="orbit-core"><b>β.</b><small>Creative System</small></div>
          </div>
          <div className="floating-proof"><b>OP-Level Motion</b><span>Premium interactions + clean conversion flow</span></div>
        </div>
      </div>
    </section>
  );
}

function Counter({ value, label }) {
  const [num, setNum] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / 1100);
        setNum(Math.floor(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      io.disconnect();
    }, { threshold: .6 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [value]);
  return <article ref={ref} className="metric"><strong>{num}+</strong><span>{label}</span></article>;
}

function HomePage({ setPath }) {
  return (
    <>
      <Hero setPath={setPath} />
      <Marquee />
      <section className="section services-preview">
        <div className="container">
          <SectionHead eyebrow="Services Command" title="A complete digital team inside one polished system." text="Every service is aligned with one mission: make your brand look premium, perform smoothly and convert better." center />
          <div className="service-grid compact">
            {services.slice(0,6).map((s, i) => <ServiceCard key={s.slug} service={s} setPath={setPath} index={i} />)}
          </div>
        </div>
      </section>
      <VisualBreak />
      <ScrollCinema />
      <GlobalSection />
      <FeaturedWork setPath={setPath} />
      <VideoTestimonials />
      <CreativeLab />
      <TeamPreview setPath={setPath} />
      <CTA setPath={setPath} />
    </>
  );
}

function Marquee() {
  const items = ['Websites', 'Branding', 'Graphic Design', 'Video Editing', 'SEO', 'Marketing', 'Automation', 'Funnels', 'CMS', 'CRM'];
  return <div className="marquee"><div>{[...items, ...items, ...items].map((item, i) => <React.Fragment key={i}><span>{item}</span><i /></React.Fragment>)}</div></div>;
}

function SectionHead({ eyebrow, title, text, center = false }) {
  return (
    <div className={`section-head reveal ${center ? 'center' : ''}`}>
      <span className="eyebrow"><i /> {eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function ServiceCard({ service, setPath, index = 0 }) {
  return (
    <article className="service-card motion-card stagger-item" style={{ '--delay': `${index * 70}ms` }}>
      <div className="service-card-top"><span className="icon-box">{service.icon}</span><small>0{index + 1}</small></div>
      <h3>{service.title}</h3>
      <p>{service.short}</p>
      <div className="chips">{service.points.slice(0,3).map(p => <span key={p}>{p}</span>)}</div>
      <Link to={`/services/${service.slug}`} setPath={setPath} className="text-link">Explore service →</Link>
    </article>
  );
}

function VisualBreak() {
  return (
    <section className="section visual-break">
      <div className="container visual-grid">
        <div className="visual-copy reveal">
          <span className="eyebrow"><i /> Visual quality</span>
          <h2>Between strategy and execution, we build visuals that feel expensive.</h2>
          <p>React allows us to create reusable visual systems: animated cards, dynamic service blocks, team modals, interactive globe and smooth scroll sections — all cleanly structured for Vercel deployment.</p>
        </div>
        <div className="showcase-stack reveal delay-1">
          <img src="/assets/visual-web.svg" alt="Premium website visual" />
          <img src="/assets/visual-brand.svg" alt="Brand system visual" />
        </div>
      </div>
    </section>
  );
}

function ScrollCinema() {
  const ref = useRef(null);
  const [x, setX] = useState(0);
  const phases = [
    ['01', 'Discover', 'We map the client goal, audience, offer and conversion path.'],
    ['02', 'Design', 'We create premium visuals, content sections and motion direction.'],
    ['03', 'Build', 'We develop responsive pages, CMS systems and growth infrastructure.'],
    ['04', 'Launch', 'We polish, test, optimize and launch with a complete digital presence.'],
    ['05', 'Scale', 'We support marketing, SEO, automation and long-term improvements.']
  ];
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const max = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -rect.top / max));
      setX(p);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <section className="scroll-cinema" ref={ref}>
      <div className="scroll-sticky">
        <div className="container"><SectionHead eyebrow="Cinematic Scroll" title="A premium moving section that tells the launch story." text="The section moves with scroll, giving the home page a more advanced, high-end agency feel." /></div>
        <div className="cinema-track" style={{ transform: `translateX(calc(${x * -100}% + ${x * 55}vw))` }}>
          {phases.map(([num, title, text]) => <article key={num} className="cinema-panel"><small>Phase {num}</small><h3>{title}</h3><p>{text}</p><div className="mini-bars"><i /><i /><i /></div></article>)}
        </div>
      </div>
    </section>
  );
}

function GlobalSection() {
  return (
    <section className="section global-section">
      <div className="container globe-layout">
        <div className="reveal">
          <span className="eyebrow"><i /> Global reach</span>
          <h2>Real 3D-style globe with countries where our clients can grow.</h2>
          <p>Drag the globe, explore flags, and show your agency as a global digital partner. Countries are placed by latitude and longitude on a canvas globe.</p>
          <div className="country-grid">{countries.map(c => <span key={c.label}>{c.flag} {c.label}</span>)}</div>
        </div>
        <div className="globe-card reveal delay-1"><Globe /></div>
      </div>
    </section>
  );
}

function Globe() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = 1;
    let ry = -0.55, rx = -0.18, dragging = false, last = [0,0];
    const lands = [
      [[70,-170],[55,-140],[60,-105],[48,-70],[26,-85],[18,-100],[30,-125],[44,-155]],
      [[12,-82],[-10,-78],[-40,-62],[-55,-70],[-20,-50],[5,-60]],
      [[58,-10],[52,18],[40,34],[32,10],[44,-8]],
      [[34,-18],[22,20],[4,28],[-28,20],[-35,8],[-3,-8]],
      [[62,40],[55,88],[36,112],[20,104],[8,78],[25,52]],
      [[35,68],[28,85],[20,76],[24,62]],
      [[-11,112],[-38,116],[-43,150],[-20,154]],
      [[70,20],[72,72],[62,96],[55,42]]
    ];
    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px'; ctx.setTransform(dpr,0,0,dpr,0,0);
    };
    const project = (lat, lon) => {
      const la = lat * Math.PI / 180, lo = lon * Math.PI / 180 + ry;
      let x = Math.cos(la) * Math.sin(lo);
      let y = Math.sin(la);
      let z = Math.cos(la) * Math.cos(lo);
      const y2 = y * Math.cos(rx) - z * Math.sin(rx);
      const z2 = y * Math.sin(rx) + z * Math.cos(rx);
      y = y2; z = z2;
      const r = Math.min(w, h) * .38;
      return { x: w/2 + x*r, y: h/2 - y*r, z, r };
    };
    const line = (pts, stroke, alpha=.32, width=1) => {
      ctx.beginPath(); let started=false;
      pts.forEach(([lat,lon]) => { const p=project(lat,lon); if(p.z<-.08){started=false; return;} if(!started){ctx.moveTo(p.x,p.y); started=true;} else ctx.lineTo(p.x,p.y); });
      ctx.strokeStyle = stroke; ctx.globalAlpha = alpha; ctx.lineWidth=width; ctx.stroke(); ctx.globalAlpha=1;
    };
    const draw = () => {
      ctx.clearRect(0,0,w,h);
      const R = Math.min(w,h)*.38, cx=w/2, cy=h/2;
      const grad = ctx.createRadialGradient(cx-R*.35, cy-R*.35, R*.05, cx, cy, R);
      grad.addColorStop(0, 'rgba(245,240,255,.95)'); grad.addColorStop(.28, 'rgba(192,132,252,.78)'); grad.addColorStop(.72, 'rgba(70,28,116,.98)'); grad.addColorStop(1, 'rgba(15,8,26,1)');
      ctx.save(); ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.clip();
      ctx.fillStyle=grad; ctx.fillRect(cx-R,cy-R,R*2,R*2);
      for(let lat=-60; lat<=60; lat+=20){ const pts=[]; for(let lon=-180; lon<=180; lon+=4) pts.push([lat,lon]); line(pts,'#fff',.22,1); }
      for(let lon=-180; lon<180; lon+=20){ const pts=[]; for(let lat=-80; lat<=80; lat+=4) pts.push([lat,lon]); line(pts,'#fff',.14,1); }
      lands.forEach(poly => { ctx.beginPath(); let started=false; poly.forEach(([lat,lon]) => { const p=project(lat,lon); if(p.z<-.15){ return; } if(!started){ctx.moveTo(p.x,p.y); started=true;} else ctx.lineTo(p.x,p.y); }); if(started){ctx.closePath(); ctx.fillStyle='rgba(237,233,254,.55)'; ctx.fill(); ctx.strokeStyle='rgba(255,255,255,.45)'; ctx.stroke();} });
      ctx.restore();
      ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.strokeStyle='rgba(237,233,254,.72)'; ctx.lineWidth=2; ctx.stroke();
      const glow = ctx.createRadialGradient(cx,cy,R*.75,cx,cy,R*1.23); glow.addColorStop(0,'rgba(192,132,252,0)'); glow.addColorStop(1,'rgba(192,132,252,.28)'); ctx.fillStyle=glow; ctx.beginPath(); ctx.arc(cx,cy,R*1.24,0,Math.PI*2); ctx.fill();
      countries.forEach(c => { const p=project(c.lat,c.lon); if(p.z<.08) return; const scale=.65+p.z*.35; ctx.font=`${20*scale}px Arial`; ctx.textAlign='center'; ctx.fillText(c.flag,p.x,p.y-8); ctx.fillStyle='rgba(255,255,255,.9)'; ctx.font=`${10*scale}px Arial`; ctx.fillText(c.label,p.x,p.y+12); ctx.fillStyle='rgba(192,132,252,.9)'; ctx.beginPath(); ctx.arc(p.x,p.y,3.5*scale,0,Math.PI*2); ctx.fill(); });
      ry += dragging ? 0 : .0028;
      requestAnimationFrame(draw);
    };
    resize(); draw();
    window.addEventListener('resize', resize);
    canvas.addEventListener('pointerdown', e => { dragging=true; last=[e.clientX,e.clientY]; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', e => { if(!dragging) return; ry += (e.clientX-last[0])*.008; rx += (e.clientY-last[1])*.006; rx=Math.max(-.9,Math.min(.9,rx)); last=[e.clientX,e.clientY]; });
    window.addEventListener('pointerup', () => dragging=false);
    return () => window.removeEventListener('resize', resize);
  }, []);
  return <canvas className="globe-canvas" ref={canvasRef} aria-label="Interactive 3D globe" />;
}

function FeaturedWork({ setPath }) {
  return (
    <section className="section">
      <div className="container">
        <div className="split-head">
          <SectionHead eyebrow="Portfolio" title="Selected work with visual case-study style presentation." text="Every project card uses bold visuals, tags and clear structure so clients can understand the value instantly." />
          <Link to="/work" setPath={setPath} className="btn btn-ghost magnetic">View all work</Link>
        </div>
        <div className="work-grid">{work.slice(0,4).map((item, i) => <WorkCard key={item.title} item={item} index={i} />)}</div>
      </div>
    </section>
  );
}

function WorkCard({ item, index=0 }) {
  return (
    <article className="work-card motion-card stagger-item" style={{ '--delay': `${index*80}ms` }}>
      <div className="work-image"><img src={item.image} alt={item.title} /></div>
      <div className="work-body"><small>{item.type}</small><h3>{item.title}</h3><div className="chips">{item.tags.map(t => <span key={t}>{t}</span>)}</div></div>
    </article>
  );
}

function VideoTestimonials() {
  return (
    <section className="section video-section">
      <div className="container">
        <SectionHead eyebrow="Client proof" title="Video testimonial reels will sit here beautifully." text="Dummy reel cards are ready. Later you can replace these with real vertical client feedback videos." center />
        <div className="reel-grid">{testimonials.map((t, i) => <article className="reel-card motion-card" key={i}><div className="reel-screen"><span className="play">▶</span><small>{t.video}</small></div><h3>{t.name}</h3><p>{t.text}</p><b>{t.country}</b></article>)}</div>
      </div>
    </section>
  );
}

function CreativeLab() {
  return (
    <section className="section lab-section">
      <div className="container lab-layout">
        <div className="lab-visual reveal"><div className="cube"><i /><i /><i /></div><div className="lab-rings"><span /><span /><span /></div></div>
        <div className="reveal delay-1"><span className="eyebrow"><i /> Creative command lab</span><h2>React components, motion systems and visual blocks make the site feel alive.</h2><p>Compared to static HTML, this React build uses reusable components, dynamic pages, modal team profiles, interactive globe canvas, route-based pages and polished UI states.</p><div className="lab-points"><span>Reusable components</span><span>Route-based pages</span><span>Canvas globe</span><span>Advanced modals</span></div></div>
      </div>
    </section>
  );
}

function TeamPreview({ setPath }) {
  return (
    <section className="section">
      <div className="container">
        <div className="split-head"><SectionHead eyebrow="Team" title="A creative team section with premium half-body cards." text="Cards are designed to feel like a modern agency roster instead of a boring list." /><Link to="/team" setPath={setPath} className="btn btn-ghost magnetic">Meet the team</Link></div>
        <div className="team-strip">{team.slice(0,4).map((m, i) => <TeamMini key={m.name} member={m} index={i} />)}</div>
      </div>
    </section>
  );
}

function TeamMini({ member, index }) {
  return <article className="team-mini motion-card stagger-item" style={{ '--delay': `${index*80}ms` }}><img src={member.image} alt={member.name} /><div><h3>{member.name}</h3><p>{member.role}</p></div></article>;
}

function CTA({ setPath }) {
  return <section className="section cta-section"><div className="container cta-card reveal"><span>Ready to launch?</span><h2>Let’s create a premium digital presence for your next client.</h2><p>Website, branding, marketing, video, automation and growth — all aligned in one system.</p><Link to="/contact" setPath={setPath} className="btn btn-primary magnetic">Start Project Now <span>↗</span></Link></div></section>;
}

function ServicesPage({ setPath }) {
  return <><PageHero eyebrow="Services" title="Premium services for every digital need." text="Separate service pages are included, with structured deliverables, visuals and clean conversion CTAs." /><section className="section"><div className="container service-grid">{services.map((s,i) => <ServiceCard key={s.slug} service={s} setPath={setPath} index={i} />)}</div></section><section className="section"><div className="container process-grid">{['Discovery', 'Direction', 'Design', 'Development', 'Launch', 'Scale'].map((p,i)=><article className="process-card motion-card" key={p}><small>0{i+1}</small><h3>{p}</h3><p>Clear process, premium quality control and client-focused delivery.</p></article>)}</div></section><CTA setPath={setPath}/></>;
}

function ServiceDetailPage({ slug, setPath }) {
  const service = services.find(s => s.slug === slug) || services[0];
  return <><PageHero eyebrow="Service Detail" title={service.title} text={service.short} /><section className="section"><div className="container detail-layout"><div className="detail-copy reveal"><span className="icon-box big">{service.icon}</span><h2>{service.title} built with premium systems.</h2><p>{service.short} We focus on clean presentation, responsive structure, reliable delivery and a digital experience that helps clients trust the brand faster.</p><div className="deliverables">{service.deliverables.map(d => <span key={d}>✓ {d}</span>)}</div><Link to="/contact" setPath={setPath} className="btn btn-primary magnetic">Start this service</Link></div><div className="detail-image reveal delay-1"><img src={service.image} alt={service.title} /></div></div></section><FeaturedWork setPath={setPath}/></>;
}

function WorkPage() {
  return <><PageHero eyebrow="Work" title="Portfolio visuals made to sell the quality instantly." text="Use this grid to present client projects, service categories and campaign visuals in a bold, premium style." /><section className="section"><div className="container work-grid wide">{work.map((w,i) => <WorkCard key={w.title} item={w} index={i} />)}</div></section><VideoTestimonials/></>;
}

function TeamPage() {
  const [selected, setSelected] = useState(null);
  return <><PageHero eyebrow="Team" title="Creative people behind the Beta Dot Net system." text="A more advanced team design with half-body visuals, hover motion and popup detail cards." /><section className="section team-page"><div className="container team-layout"><div className="team-orbit reveal"><span>Strategy</span><span>Design</span><span>Web</span><span>Video</span><span>Growth</span><b>β.</b></div><div className="team-grid-pro">{team.map((m,i)=><button key={m.name} className="team-card-pro motion-card stagger-item" style={{'--delay':`${i*70}ms`}} onClick={()=>setSelected(m)}><img src={m.image} alt={m.name}/><div><small>{m.role}</small><h3>{m.name}</h3><p>{m.skills.join(' • ')}</p></div><span className="team-open">View profile →</span></button>)}</div></div></section>{selected && <TeamModal member={selected} onClose={()=>setSelected(null)} />}</>;
}

function TeamModal({ member, onClose }) {
  return <div className="modal-backdrop" onClick={onClose}><div className="team-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={onClose}>×</button><img src={member.image} alt={member.name}/><div><small>{member.role}</small><h2>{member.name}</h2><p>{member.bio}</p><div className="chips">{member.skills.map(s=><span key={s}>{s}</span>)}</div></div></div></div>;
}

function ContactPage() {
  return <><PageHero eyebrow="Contact" title="Let’s build your next premium digital system." text="Send the project details and Beta Dot Net can handle the complete creative-tech delivery." /><section className="section"><div className="container contact-layout"><div className="contact-cards reveal"><article><b>Email</b><a href="mailto:abdulmueed5666@gmail.com">abdulmueed5666@gmail.com</a></article><article><b>Phone</b><a href="tel:+923159242015">+92 315 9242015</a></article><article><b>Services</b><span>Websites, design, SEO, video, automation and marketing</span></article></div><form className="contact-form reveal delay-1"><input placeholder="Your name"/><input placeholder="Your email"/><select defaultValue=""><option value="" disabled>Project type</option><option>Website</option><option>Branding</option><option>Video Editing</option><option>SEO / Marketing</option><option>Automation</option></select><textarea placeholder="Tell us about your project" rows="6"/><button type="button" className="btn btn-primary">Send Project Request</button></form></div></section></>;
}

function PageHero({ eyebrow, title, text }) {
  return <section className="page-hero section"><div className="container"><span className="eyebrow"><i /> {eyebrow}</span><h1>{title}</h1><p>{text}</p></div></section>;
}

function Router() {
  const [path, setPath] = usePathname();
  const slugMatch = path.match(/^\/services\/(.+)/);
  let page = <HomePage setPath={setPath} />;
  if (path === '/services') page = <ServicesPage setPath={setPath} />;
  if (slugMatch) page = <ServiceDetailPage slug={slugMatch[1]} setPath={setPath} />;
  if (path === '/work') page = <WorkPage />;
  if (path === '/team') page = <TeamPage />;
  if (path === '/contact') page = <ContactPage />;
  return <Shell path={path} setPath={setPath}>{page}</Shell>;
}

createRoot(document.getElementById('root')).render(<Router />);
