import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Sparkles, ArrowRight, Users, Package, BarChart3,
  Shield, Star, ChevronRight
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* ─── data ─────────────────────────────────────────── */
const features = [
  { icon: Users,     color: '#7c3aed', glow: 'rgba(124,58,237,0.15)',  bg: 'rgba(124,58,237,0.08)', title: 'User Management',      desc: 'Full CRUD for users with role-based access, status tracking, and instant search.' },
  { icon: Package,   color: '#f97316', glow: 'rgba(249,115,22,0.15)',  bg: 'rgba(249,115,22,0.08)', title: 'Resource Tracking',    desc: 'Manage inventory assets, monitor availability, and get low-stock alerts instantly.' },
  { icon: BarChart3, color: '#10b981', glow: 'rgba(16,185,129,0.15)',  bg: 'rgba(16,185,129,0.08)', title: 'Live Analytics',       desc: 'Beautiful charts, KPI cards with counter animations, and activity trend insights.' },
  { icon: Shield,    color: '#f472b6', glow: 'rgba(244,114,182,0.15)', bg: 'rgba(244,114,182,0.08)', title: 'Secure Auth',          desc: 'Supabase authentication, protected routes, session persistence, and clean logout flows.' },
];

const stats = [
  { value: 248, label: 'Users Managed',     suffix: '+', color: '#7c3aed' },
  { value: 134, label: 'Resources Tracked', suffix: '',  color: '#f97316' },
  { value: 42,  label: 'Active Tasks',      suffix: '',  color: '#10b981' },
  { value: 99,  label: 'Uptime %',          suffix: '%', color: '#f472b6' },
];

const testimonials = [
  { name: 'Sarah Chen',   role: 'Product Manager',   text: 'Nexus transformed how we manage our team assets. The UI is incredibly intuitive.', rating: 5 },
  { name: 'Marcus Lee',   role: 'Engineering Lead',  text: 'Finally an admin dashboard that doesn\'t look like it\'s from 2010. Stunning design.', rating: 5 },
  { name: 'Emma Davis',   role: 'Operations Head',   text: 'The analytics and real-time tracking saved us hours of manual reporting every week.', rating: 5 },
];

/* ─── component ─────────────────────────────────────── */
const LandingPage = () => {
  const navigate = useNavigate();
  const heroRef     = useRef(null);
  const tagRef      = useRef(null);
  const h1Ref       = useRef(null);
  const subRef      = useRef(null);
  const ctaRef      = useRef(null);
  const mockupRef   = useRef(null);
  const shape1Ref   = useRef(null);
  const shape2Ref   = useRef(null);
  const shape3Ref   = useRef(null);
  const statsRef    = useRef([]);
  const featureRefs = useRef([]);
  const glowRef     = useRef(null);
  const orb1Ref     = useRef(null);
  const orb2Ref     = useRef(null);
  const orb3Ref     = useRef(null);

  /* ── animations ── */
  useEffect(() => {
    const ctx = gsap.context(() => {

      /* hero entrance */
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.from(tagRef.current,   { y: 20, opacity: 0, duration: 0.8 })
        .from('.reveal-text',   { y: '100%', duration: 1.2, stagger: 0.15 }, '-=0.4')
        .from(subRef.current,   { y: 20, opacity: 0, duration: 0.8 }, '-=0.8')
        .from(ctaRef.current,   { y: 20, opacity: 0, duration: 0.8 }, '-=0.6')
        .from(mockupRef.current,{ y: 50, opacity: 0, duration: 1, ease: 'power3.out' }, '-=0.6');

      /* floating mockup */
      gsap.to(mockupRef.current, {
        y: -14, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1,
      });

      /* floating color orbs */
      gsap.to(orb1Ref.current, { y: -20, x: 10, duration: 4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      gsap.to(orb2Ref.current, { y: 15, x: -15, duration: 5, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      gsap.to(orb3Ref.current, { y: -10, x: 20, duration: 3.5, ease: 'sine.inOut', yoyo: true, repeat: -1 });

      /* floating geometric shapes */
      gsap.to(shape1Ref.current, { y: 30, rotation: 15, duration: 4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      gsap.to(shape2Ref.current, { y: -20, rotation: -20, duration: 5, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      gsap.to(shape3Ref.current, { y: -30, rotation: 25, duration: 6, ease: 'sine.inOut', yoyo: true, repeat: -1 });

      /* stats counters */
      statsRef.current.forEach((el, i) => {
        if (!el) return;
        const target = stats[i].value;
        const suffix = stats[i].suffix;
        const numEl  = el.querySelector('.stat-num');
        const runCounter = () => {
          gsap.from(el, { y: 30, opacity: 0, duration: 0.6, ease: 'power3.out', delay: i * 0.1 });
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target, duration: 1.8, ease: 'power2.out',
            onUpdate: () => { numEl.textContent = Math.round(obj.val).toLocaleString() + suffix; },
            onComplete: () => { numEl.textContent = target.toLocaleString() + suffix; },
          });
        };
        ScrollTrigger.create({
          trigger: el, start: 'top 90%',
          onEnter: runCounter,
          once: true,
        });
      });

      /* feature cards */
      featureRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.set(el, { y: 0, opacity: 1 });
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: 'top 92%' },
          y: 36, opacity: 0, duration: 0.6, ease: 'power3.out', delay: i * 0.08,
        });
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  /* ── magnetic buttons ── */
  const handleMagnetic = (e, strength = 0.35) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx   = (e.clientX - rect.left - rect.width  / 2) * strength;
    const dy   = (e.clientY - rect.top  - rect.height / 2) * strength;
    gsap.to(e.currentTarget, { x: dx, y: dy, duration: 0.3, ease: 'power2.out' });
  };
  const resetMagnetic = (e) => {
    gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,0.4)' });
  };

  return (
    <div ref={heroRef} style={{ background: 'var(--color-surface-base)', overflowX: 'hidden' }}>

      {/* ── NAV ────────────────────────────────────── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 48px', height: 64,
        background: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--color-border)',
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <div style={{
            width:34,height:34,borderRadius:9,
            background:'linear-gradient(135deg,#7c3aed,#f97316)',
            display:'flex',alignItems:'center',justifyContent:'center',
            boxShadow:'0 4px 14px rgba(124,58,237,0.3)',
          }}>
            <Sparkles size={18} color="#fff"/>
          </div>
          <span style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'1.1rem', color: 'var(--color-text-primary)' }}>
            Nexus
          </span>
        </div>
        <div style={{ display:'flex', gap:10 }}>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/login')}>Sign In</button>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => navigate('/login')}
            onMouseMove={handleMagnetic}
            onMouseLeave={resetMagnetic}
          >
            Get Started <ArrowRight size={14}/>
          </button>
        </div>
      </nav>

      {/* ── HERO ──────────────────────────────────── */}
      <section style={{
        minHeight: '100vh',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '120px 24px 80px',
        position: 'relative', textAlign: 'center',
      }}>
        {/* Floating color orbs */}
        <div ref={orb1Ref} style={{
          position:'absolute', top:'15%', left:'10%',
          width:280, height:280,
          background:'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)',
          borderRadius:'50%', pointerEvents:'none', willChange:'transform',
        }}/>
        <div ref={orb2Ref} style={{
          position:'absolute', top:'60%', right:'8%',
          width:200, height:200,
          background:'radial-gradient(circle, rgba(249,115,22,0.1) 0%, transparent 70%)',
          borderRadius:'50%', pointerEvents:'none', willChange:'transform',
        }}/>
        <div ref={orb3Ref} style={{
          position:'absolute', bottom:'20%', left:'25%',
          width:250, height:250,
          background:'radial-gradient(circle, rgba(244,114,182,0.08) 0%, transparent 70%)',
          borderRadius:'50%', pointerEvents:'none', willChange:'transform',
        }}/>

        {/* Floating Geometric SVGs */}
        <svg ref={shape1Ref} style={{ position: 'absolute', top: '25%', left: '15%', width: 120, height: 120, opacity: 0.4, willChange: 'transform', pointerEvents: 'none' }} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="80" height="80" rx="20" stroke="url(#paint0_linear)" strokeWidth="2"/>
          <defs>
            <linearGradient id="paint0_linear" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#7c3aed"/>
              <stop offset="1" stopColor="#f97316"/>
            </linearGradient>
          </defs>
        </svg>

        <svg ref={shape2Ref} style={{ position: 'absolute', top: '15%', right: '20%', width: 80, height: 80, opacity: 0.3, willChange: 'transform', pointerEvents: 'none' }} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="40" stroke="url(#paint1_linear)" strokeWidth="2"/>
          <defs>
            <linearGradient id="paint1_linear" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#10b981"/>
              <stop offset="1" stopColor="#3b82f6"/>
            </linearGradient>
          </defs>
        </svg>

        <svg ref={shape3Ref} style={{ position: 'absolute', bottom: '30%', right: '10%', width: 100, height: 100, opacity: 0.3, willChange: 'transform', pointerEvents: 'none' }} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="50,10 90,90 10,90" stroke="url(#paint2_linear)" strokeWidth="2" strokeLinejoin="round"/>
          <defs>
            <linearGradient id="paint2_linear" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#f472b6"/>
              <stop offset="1" stopColor="#7c3aed"/>
            </linearGradient>
          </defs>
        </svg>

        {/* tag */}
        <div ref={tagRef} style={{
          display:'inline-flex', alignItems:'center', gap:8,
          background:'rgba(124,58,237,0.06)', border:'1px solid rgba(124,58,237,0.15)',
          borderRadius:40, padding:'6px 16px', marginBottom:28,
        }}>
          <span style={{ width:6, height:6, borderRadius:'50%', background:'#7c3aed', display:'inline-block' }}/>
          <span style={{ fontSize:'0.8125rem', color:'#7c3aed', fontWeight:600 }}>
            Smart Admin Dashboard — Built with Supabase
          </span>
        </div>

        {/* headline */}
        <h1 ref={h1Ref} className="text-display" style={{ maxWidth:780, marginBottom:24 }}>
          <div style={{ overflow: 'hidden', paddingBottom: 4 }}>
            <div className="reveal-text">Manage everything.</div>
          </div>
          <div style={{ overflow: 'hidden', paddingBottom: 10 }}>
            <div className="reveal-text gradient-text">Beautifully.</div>
          </div>
        </h1>

        <p ref={subRef} style={{
          color:'var(--color-text-muted)', fontSize:'1.125rem',
          lineHeight:1.75, maxWidth:560, marginBottom:40,
        }}>
          Nexus is a premium admin dashboard for managing users, resources, and
          analytics — built with React, GSAP, and a relentless focus on product polish.
        </p>

        {/* CTA row */}
        <div ref={ctaRef} style={{ display:'flex', gap:14, flexWrap:'wrap', justifyContent:'center' }}>
          <button
            className="btn btn-primary btn-lg"
            style={{ gap:10 }}
            onClick={() => navigate('/login')}
            onMouseMove={handleMagnetic}
            onMouseLeave={resetMagnetic}
          >
            Enter Dashboard <ArrowRight size={18}/>
          </button>
          <button
            className="btn btn-secondary btn-lg"
            onClick={() => document.getElementById('features').scrollIntoView({ behavior:'smooth' })}
          >
            Explore Features
          </button>
        </div>

        {/* Dashboard mockup */}
        <div ref={mockupRef} style={{
          marginTop: 64, width:'100%', maxWidth:900,
          position:'relative', willChange:'transform',
        }}>
          <div style={{
            background:'rgba(255,255,255,0.85)',
            border:'1px solid rgba(124,58,237,0.1)',
            borderRadius:16,
            padding:0,
            boxShadow:'0 40px 80px rgba(124,58,237,0.1), 0 8px 30px rgba(0,0,0,0.06)',
            overflow:'hidden',
          }}>
            {/* mock topbar */}
            <div style={{
              height:44, background:'rgba(255,255,255,0.95)',
              borderBottom:'1px solid rgba(124,58,237,0.08)',
              display:'flex', alignItems:'center', padding:'0 16px', gap:8,
            }}>
              {['#ef4444','#f59e0b','#10b981'].map(c => (
                <div key={c} style={{ width:10, height:10, borderRadius:'50%', background:c, opacity:0.8 }}/>
              ))}
              <div style={{
                flex:1, marginLeft:12, background:'rgba(124,58,237,0.04)',
                borderRadius:6, height:22,
                border:'1px solid rgba(124,58,237,0.08)',
                display:'flex', alignItems:'center', padding:'0 10px',
              }}>
                <span style={{ fontSize:'0.6875rem', color:'var(--color-text-muted)' }}>
                  localhost:5173/dashboard
                </span>
              </div>
            </div>
            {/* mock content */}
            <div style={{ display:'flex' }}>
              {/* sidebar preview */}
              <div style={{
                width:160, background:'rgba(124,58,237,0.02)',
                borderRight:'1px solid rgba(124,58,237,0.06)',
                padding:'16px 12px', display:'flex', flexDirection:'column', gap:6,
              }}>
                {['Dashboard','Users','Resources','Analytics','Settings'].map((l,i) => (
                  <div key={l} style={{
                    padding:'7px 10px', borderRadius:6, fontSize:'0.75rem',
                    background: i===0 ? 'rgba(124,58,237,0.1)' : 'transparent',
                    color: i===0 ? '#7c3aed' : 'var(--color-text-muted)',
                    borderLeft: i===0 ? '2px solid #7c3aed' : '2px solid transparent',
                    fontWeight: i===0 ? 600 : 400,
                  }}>{l}</div>
                ))}
              </div>
              {/* main area */}
              <div style={{ flex:1, padding:20, background:'var(--color-surface-base)' }}>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10, marginBottom:14 }}>
                  {[
                    {v:'248',l:'Total Users',c:'#7c3aed'},
                    {v:'134',l:'Resources',c:'#f97316'},
                    {v:'17', l:'Pending',   c:'#f472b6'},
                    {v:'42', l:'Tasks',     c:'#10b981'},
                  ].map(m => (
                    <div key={m.l} style={{
                      background:'rgba(255,255,255,0.8)',
                      border:'1px solid rgba(124,58,237,0.06)',
                      borderRadius:8, padding:'10px 12px',
                      borderLeft: `3px solid ${m.c}`,
                    }}>
                      <div style={{ fontSize:'1rem', fontWeight:700, color:m.c, fontFamily:'var(--font-display)' }}>{m.v}</div>
                      <div style={{ fontSize:'0.625rem', color:'var(--color-text-muted)', marginTop:2 }}>{m.l}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:10 }}>
                  <div style={{
                    background:'rgba(255,255,255,0.6)',
                    border:'1px solid rgba(124,58,237,0.06)',
                    borderRadius:8, height:100,
                    display:'flex', alignItems:'flex-end', padding:'8px 12px', gap:4,
                  }}>
                    {[40,65,50,80,70,90,60].map((h,i) => (
                      <div key={i} style={{
                        flex:1, height:`${h}%`,
                        background: i===5 ? 'linear-gradient(#7c3aed,#a855f7)' : 'rgba(124,58,237,0.15)',
                        borderRadius:'3px 3px 0 0',
                      }}/>
                    ))}
                  </div>
                  <div style={{
                    background:'rgba(255,255,255,0.6)',
                    border:'1px solid rgba(124,58,237,0.06)',
                    borderRadius:8, height:100,
                    display:'flex', flexDirection:'column', justifyContent:'center',
                    alignItems:'center', gap:4,
                  }}>
                    <div style={{
                      width:52, height:52, borderRadius:'50%',
                      border:'5px solid rgba(124,58,237,0.12)',
                      borderTop:'5px solid #7c3aed',
                      borderRight:'5px solid #f97316',
                    }}/>
                    <span style={{ fontSize:'0.5625rem', color:'var(--color-text-muted)' }}>Distribution</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* glow under mockup */}
          <div style={{
            position:'absolute', bottom:-30, left:'20%', right:'20%', height:60,
            background:'radial-gradient(ellipse, rgba(124,58,237,0.15) 0%, transparent 70%)',
            filter:'blur(20px)', pointerEvents:'none',
          }}/>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────── */}
      <section style={{
        padding:'80px 24px',
        borderTop:'1px solid var(--color-border)',
        borderBottom:'1px solid var(--color-border)',
        background:'rgba(124,58,237,0.02)',
      }}>
        <div style={{
          maxWidth:900, margin:'0 auto',
          display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))', gap:32,
          textAlign:'center',
        }}>
          {stats.map((s, i) => (
            <div key={s.label} ref={el => statsRef.current[i] = el}>
              <div className="text-display gradient-text stat-num" style={{ fontSize:'2.5rem', lineHeight:1 }}>
                0
              </div>
              <div style={{ fontSize:'0.625rem', letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--color-text-muted)', marginTop:6, fontWeight:600 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ──────────────────────────────── */}
      <section id="features" style={{ padding:'100px 24px', maxWidth:1200, margin:'0 auto' }}>
        <div style={{ textAlign:'center', marginBottom:64 }}>
          <p className="text-section-label" style={{ marginBottom:12 }}>Capabilities</p>
          <h2 className="text-h1" style={{ marginBottom:16 }}>
            Everything you need to{' '}
            <span className="gradient-text">manage smarter</span>
          </h2>
          <p style={{ color:'var(--color-text-muted)', maxWidth:480, margin:'0 auto', lineHeight:1.7 }}>
            Four powerful modules that give you complete control over your organization's operations.
          </p>
        </div>
        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',
          gap:24,
        }}>
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                ref={el => featureRefs.current[i] = el}
                className="glass-card surface-glow"
                style={{ padding:'28px 24px', borderLeft:`3px solid ${f.color}` }}
              >
                <div style={{
                  width:48, height:48, borderRadius:12,
                  background: f.bg,
                  border:`1px solid ${f.glow}`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  marginBottom:18,
                }}>
                  <Icon size={22} color={f.color}/>
                </div>
                <h3 className="text-h3" style={{ marginBottom:10 }}>{f.title}</h3>
                <p style={{ color:'var(--color-text-muted)', fontSize:'0.875rem', lineHeight:1.7 }}>{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────── */}
      <section style={{
        padding:'80px 24px',
        background:'rgba(124,58,237,0.02)',
        borderTop:'1px solid var(--color-border)',
      }}>
        <div style={{ maxWidth:1100, margin:'0 auto' }}>
          <div style={{ textAlign:'center', marginBottom:52 }}>
            <p className="text-section-label" style={{ marginBottom:12 }}>Testimonials</p>
            <h2 className="text-h2">Trusted by teams who ship fast</h2>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:20 }}>
            {testimonials.map(t => (
              <div key={t.name} className="glass-card" style={{ padding:'24px 22px' }}>
                <div style={{ display:'flex', gap:3, marginBottom:14 }}>
                  {Array(t.rating).fill(0).map((_,i) => <Star key={i} size={14} fill="#f59e0b" color="#f59e0b"/>)}
                </div>
                <p style={{ color:'var(--color-text-secondary)', fontSize:'0.9rem', lineHeight:1.7, marginBottom:18 }}>
                  "{t.text}"
                </p>
                <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                  <div style={{
                    width:32, height:32, borderRadius:'50%',
                    background:'linear-gradient(135deg,#7c3aed,#f97316)',
                    display:'flex', alignItems:'center', justifyContent:'center',
                    fontSize:'0.75rem', fontWeight:700, color:'#fff',
                  }}>
                    {t.name.slice(0,2)}
                  </div>
                  <div>
                    <div style={{ fontSize:'0.8125rem', fontWeight:600, color:'var(--color-text-primary)' }}>{t.name}</div>
                    <div style={{ fontSize:'0.6875rem', color:'var(--color-text-muted)' }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────── */}
      <section style={{ padding:'100px 24px', textAlign:'center' }}>
        <div style={{
          maxWidth:640, margin:'0 auto',
          background:'linear-gradient(135deg, rgba(124,58,237,0.06), rgba(249,115,22,0.04))',
          border:'1px solid rgba(124,58,237,0.12)',
          borderRadius:24, padding:'56px 40px',
          boxShadow:'0 0 60px rgba(124,58,237,0.06)',
        }}>
          <div style={{ display:'flex', justifyContent:'center', marginBottom:24 }}>
            <div style={{
              width:56, height:56, borderRadius:14,
              background:'linear-gradient(135deg,#7c3aed,#f97316)',
              display:'flex', alignItems:'center', justifyContent:'center',
              boxShadow:'0 8px 24px rgba(124,58,237,0.3)',
            }}>
              <Sparkles size={28} color="#fff"/>
            </div>
          </div>
          <h2 className="text-h1" style={{ marginBottom:16 }}>
            Ready to take{' '}
            <span className="gradient-text">control?</span>
          </h2>
          <p style={{ color:'var(--color-text-muted)', lineHeight:1.7, marginBottom:32 }}>
            Jump into the dashboard and experience premium admin tooling firsthand.
            Demo credentials are pre-filled — just click and go.
          </p>
          <button
            className="btn btn-primary btn-lg"
            onClick={() => navigate('/login')}
            onMouseMove={handleMagnetic}
            onMouseLeave={resetMagnetic}
            style={{ gap:10 }}
          >
            Launch Dashboard <ArrowRight size={18}/>
          </button>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────── */}
      <footer style={{
        borderTop:'1px solid var(--color-border)',
        padding:'28px 48px',
        display:'flex', alignItems:'center', justifyContent:'space-between',
        flexWrap:'wrap', gap:12,
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <div style={{
            width:26, height:26, borderRadius:6,
            background:'linear-gradient(135deg,#7c3aed,#f97316)',
            display:'flex', alignItems:'center', justifyContent:'center',
          }}>
            <Sparkles size={14} color="#fff"/>
          </div>
          <span style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'0.875rem', color:'var(--color-text-primary)' }}>Nexus Admin</span>
        </div>
        <span style={{ fontSize:'0.75rem', color:'var(--color-text-muted)' }}>
          Hackathon Demo Build — React + Vite + GSAP + Supabase
        </span>
      </footer>
    </div>
  );
};

export default LandingPage;
