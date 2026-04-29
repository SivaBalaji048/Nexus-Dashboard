import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import {
  Users, Package, ClipboardList, TrendingUp,
  Plus, Eye, Settings, RefreshCw,
  UserPlus, Boxes, FileText, ArrowUpRight,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  mockDashboardMetrics, mockUserGrowthData,
  mockActivityData, mockResourceDistribution, mockRecentActivity,
} from '../../constants/mockData';

/* ─── KPI config ──────────────────────────────── */
const kpiCards = [
  {
    label: 'Total Users', value: mockDashboardMetrics.totalUsers,
    growth: '+12.5%', up: true, icon: Users,
    color: '#7c3aed', bg: 'rgba(124,58,237,0.08)', glow: 'rgba(124,58,237,0.15)',
  },
  {
    label: 'Resources', value: mockDashboardMetrics.resourcesManaged,
    growth: '+8.3%', up: true, icon: Package,
    color: '#f97316', bg: 'rgba(249,115,22,0.08)', glow: 'rgba(249,115,22,0.15)',
  },
  {
    label: 'Pending Requests', value: mockDashboardMetrics.pendingRequests,
    growth: '-3.2%', up: false, icon: ClipboardList,
    color: '#f472b6', bg: 'rgba(244,114,182,0.08)', glow: 'rgba(244,114,182,0.15)',
  },
  {
    label: 'Active Tasks', value: mockDashboardMetrics.activeTasks,
    growth: '+5.7%', up: true, icon: TrendingUp,
    color: '#10b981', bg: 'rgba(16,185,129,0.08)', glow: 'rgba(16,185,129,0.15)',
  },
];

const quickActions = [
  { label: 'Add User',      icon: UserPlus,  color: '#7c3aed', to: '/users'     },
  { label: 'Add Resource',  icon: Boxes,     color: '#f97316', to: '/resources' },
  { label: 'View Reports',  icon: FileText,  color: '#10b981', to: '/analytics' },
  { label: 'Settings',      icon: Settings,  color: '#f472b6', to: '/settings'  },
];

const activityTypeColor = {
  create:  { bg:'rgba(124,58,237,0.06)',  color:'#7c3aed',  dot:'#7c3aed'  },
  update:  { bg:'rgba(249,115,22,0.06)',  color:'#f97316',  dot:'#f97316'  },
  delete:  { bg:'rgba(239,68,68,0.06)',   color:'#dc2626',  dot:'#ef4444'  },
  approve: { bg:'rgba(16,185,129,0.06)',  color:'#059669',  dot:'#10b981'  },
};

/* ─── pie colors updated ─── */
const pieColors = ['#7c3aed', '#f97316', '#10b981', '#f472b6'];

/* ─── custom tooltip ─────────────────────────── */
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background:'#fff', border:'1px solid rgba(124,58,237,0.1)',
      borderRadius:10, padding:'10px 14px', fontSize:'0.8125rem',
      boxShadow:'0 4px 16px rgba(0,0,0,0.06)',
    }}>
      <p style={{ color:'var(--color-text-muted)', marginBottom:6, fontSize:'0.75rem' }}>{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color, fontWeight:600 }}>
          {p.name}: <span style={{ color:'var(--color-text-primary)' }}>{p.value.toLocaleString()}</span>
        </p>
      ))}
    </div>
  );
};

/* ─── component ──────────────────────────────── */
const DashboardPage = () => {
  const navigate   = useNavigate();
  const cardsRef   = useRef([]);
  const numRefs    = useRef([]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* stagger card entrance */
      gsap.fromTo(cardsRef.current,
        { y: 32, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out', stagger: 0.1 }
      );

      /* counter animations */
      kpiCards.forEach((card, i) => {
        const el = numRefs.current[i];
        if (!el) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: card.value, duration: 1.6, ease: 'power2.out',
          delay: i * 0.12,
          onUpdate: () => { el.textContent = Math.round(obj.val).toLocaleString(); },
        });
      });

      /* sections slide up */
      gsap.fromTo('.dash-section',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.1, delay: 0.5 }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef}>

      {/* ── Header ─────────────────────────────── */}
      <div style={{ marginBottom: 28 }}>
        <p className="text-section-label" style={{ marginBottom: 6 }}>Overview</p>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
          <h2 className="text-h2">
            Welcome back, <span className="gradient-text">Alex 👋</span>
          </h2>
          <div style={{ display:'flex', gap:8 }}>
            <button className="btn btn-ghost btn-sm" style={{ gap:6 }}>
              <RefreshCw size={13}/> Refresh
            </button>
            <button className="btn btn-primary btn-sm" style={{ gap:6 }} onClick={() => navigate('/users')}>
              <Plus size={14}/> Add User
            </button>
          </div>
        </div>
        <p style={{ color:'var(--color-text-muted)', fontSize:'0.875rem', marginTop:4 }}>
          Here's what's happening across your organization today.
        </p>
      </div>

      {/* ── KPI Cards ──────────────────────────── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
        gap: 18, marginBottom: 28,
      }}>
        {kpiCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              ref={el => cardsRef.current[i] = el}
              className="glass-card"
              style={{ padding:'22px 22px', opacity:0, cursor:'default', borderLeft:`3px solid ${card.color}` }}
            >
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:16 }}>
                <div style={{
                  width:42, height:42, borderRadius:11,
                  background: card.bg,
                  display:'flex', alignItems:'center', justifyContent:'center',
                }}>
                  <Icon size={20} color={card.color}/>
                </div>
                <span style={{
                  fontSize:'0.75rem', fontWeight:700,
                  color: card.up ? '#059669' : '#dc2626',
                  background: card.up ? 'rgba(16,185,129,0.08)' : 'rgba(239,68,68,0.06)',
                  padding:'3px 9px', borderRadius:20,
                  display:'flex', alignItems:'center', gap:3,
                }}>
                  <ArrowUpRight size={11} style={{ transform: card.up ? 'none' : 'rotate(90deg)' }}/>
                  {card.growth}
                </span>
              </div>
              <div className="text-metric" style={{ color: card.color, marginBottom:5 }}>
                <span ref={el => numRefs.current[i] = el}>0</span>
              </div>
              <div style={{ fontSize:'0.8125rem', color:'var(--color-text-muted)' }}>{card.label}</div>
            </div>
          );
        })}
      </div>

      {/* ── Row 2: Charts ──────────────────────── */}
      <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:18, marginBottom:18 }}>

        {/* Area Chart */}
        <div className="glass-card dash-section" style={{ padding:'22px 24px', opacity:0 }}>
          <div className="section-header" style={{ marginBottom:18 }}>
            <div>
              <h3 className="text-h3" style={{ marginBottom:2 }}>Growth Trends</h3>
              <p style={{ fontSize:'0.75rem', color:'var(--color-text-muted)' }}>Users & Resources over 6 months</p>
            </div>
            <span className="badge badge-info">Live</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={mockUserGrowthData} margin={{ top:5, right:10, left:-20, bottom:0 }}>
              <defs>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#7c3aed" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#7c3aed" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorResources" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#f97316" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,58,237,0.06)" />
              <XAxis dataKey="month" tick={{ fill:'#8f8bb0', fontSize:11 }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fill:'#8f8bb0', fontSize:11 }} axisLine={false} tickLine={false}/>
              <Tooltip content={<CustomTooltip/>}/>
              <Legend wrapperStyle={{ fontSize:12, color:'#5b5685', paddingTop:8 }}/>
              <Area type="monotone" dataKey="users"     name="Users"     stroke="#7c3aed" strokeWidth={2} fill="url(#colorUsers)"     dot={{ fill:'#7c3aed', r:3 }} activeDot={{ r:5 }}/>
              <Area type="monotone" dataKey="resources" name="Resources" stroke="#f97316" strokeWidth={2} fill="url(#colorResources)" dot={{ fill:'#f97316', r:3 }} activeDot={{ r:5 }}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="glass-card dash-section" style={{ padding:'22px 24px', opacity:0 }}>
          <div style={{ marginBottom:18 }}>
            <h3 className="text-h3" style={{ marginBottom:2 }}>Resource Mix</h3>
            <p style={{ fontSize:'0.75rem', color:'var(--color-text-muted)' }}>Distribution by category</p>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie
                data={mockResourceDistribution}
                cx="50%" cy="50%" innerRadius={42} outerRadius={65}
                paddingAngle={3} dataKey="value"
              >
                {mockResourceDistribution.map((entry, i) => (
                  <Cell key={entry.name} fill={pieColors[i % pieColors.length]} stroke="transparent"/>
                ))}
              </Pie>
              <Tooltip
                formatter={(v, n) => [v + '%', n]}
                contentStyle={{
                  background:'#fff',
                  border:'1px solid rgba(124,58,237,0.1)',
                  borderRadius:10, fontSize:'0.8125rem',
                  boxShadow:'0 4px 12px rgba(0,0,0,0.06)',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display:'flex', flexDirection:'column', gap:7, marginTop:4 }}>
            {mockResourceDistribution.map((d,i) => (
              <div key={d.name} style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <div style={{ display:'flex', alignItems:'center', gap:7 }}>
                  <div style={{ width:8, height:8, borderRadius:2, background:pieColors[i % pieColors.length] }}/>
                  <span style={{ fontSize:'0.75rem', color:'var(--color-text-muted)' }}>{d.name}</span>
                </div>
                <span style={{ fontSize:'0.75rem', color:'var(--color-text-secondary)', fontWeight:600 }}>{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Row 3: Bar Chart + Activity + Quick Actions ── */}
      <div style={{ display:'grid', gridTemplateColumns:'1.4fr 1.4fr 1fr', gap:18 }}>

        {/* Bar Chart */}
        <div className="glass-card dash-section" style={{ padding:'22px 24px', opacity:0 }}>
          <div style={{ marginBottom:18 }}>
            <h3 className="text-h3" style={{ marginBottom:2 }}>Weekly Activity</h3>
            <p style={{ fontSize:'0.75rem', color:'var(--color-text-muted)' }}>Actions performed this week</p>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={mockActivityData} margin={{ top:5, right:5, left:-25, bottom:0 }}>
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#7c3aed"/>
                  <stop offset="100%" stopColor="#a855f7"/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,58,237,0.06)" vertical={false}/>
              <XAxis dataKey="day" tick={{ fill:'#8f8bb0', fontSize:11 }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fill:'#8f8bb0', fontSize:11 }} axisLine={false} tickLine={false}/>
              <Tooltip content={<CustomTooltip/>}/>
              <Bar dataKey="actions" name="Actions" fill="url(#barGrad)" radius={[4,4,0,0]} maxBarSize={32}/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity Feed */}
        <div className="glass-card dash-section" style={{ padding:'22px 22px', opacity:0 }}>
          <div className="section-header" style={{ marginBottom:16 }}>
            <h3 className="text-h3">Recent Activity</h3>
            <button className="btn btn-ghost btn-sm" style={{ gap:5, fontSize:'0.75rem' }}>
              <Eye size={12}/> View all
            </button>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
            {mockRecentActivity.map(item => {
              const style = activityTypeColor[item.type] || activityTypeColor.update;
              return (
                <div key={item.id} style={{
                  display:'flex', alignItems:'flex-start', gap:10,
                  padding:'10px 12px', borderRadius:10,
                  background:'rgba(124,58,237,0.02)',
                  border:'1px solid rgba(124,58,237,0.04)',
                  transition:'all 0.2s ease',
                  cursor:'default',
                }}
                  onMouseEnter={e => e.currentTarget.style.background='rgba(124,58,237,0.05)'}
                  onMouseLeave={e => e.currentTarget.style.background='rgba(124,58,237,0.02)'}
                >
                  <div style={{
                    width:7, height:7, borderRadius:'50%',
                    background:style.dot, marginTop:5, flexShrink:0,
                  }}/>
                  <div style={{ flex:1, overflow:'hidden' }}>
                    <p style={{ fontSize:'0.8125rem', color:'var(--color-text-primary)', fontWeight:500, lineHeight:1.3 }}>
                      <span style={{ color: style.color }}>{item.user}</span>{' '}
                      {item.action}
                    </p>
                    <p style={{ fontSize:'0.75rem', color:'var(--color-text-muted)', marginTop:2, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
                      {item.target}
                    </p>
                  </div>
                  <span style={{ fontSize:'0.6875rem', color:'var(--color-text-muted)', flexShrink:0, whiteSpace:'nowrap' }}>
                    {item.time}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass-card dash-section" style={{ padding:'22px 20px', opacity:0 }}>
          <h3 className="text-h3" style={{ marginBottom:18 }}>Quick Actions</h3>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {quickActions.map(action => {
              const Icon = action.icon;
              return (
                <button
                  key={action.label}
                  onClick={() => navigate(action.to)}
                  style={{
                    display:'flex', alignItems:'center', gap:12,
                    padding:'12px 14px', borderRadius:10,
                    background:'rgba(124,58,237,0.04)',
                    border:'1px solid rgba(124,58,237,0.06)',
                    color:'var(--color-text-secondary)',
                    cursor:'pointer', fontSize:'0.875rem', fontWeight:500,
                    transition:'all 0.2s ease', textAlign:'left', width:'100%',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background='rgba(124,58,237,0.08)';
                    e.currentTarget.style.color='var(--color-text-primary)';
                    e.currentTarget.style.transform='translateX(4px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background='rgba(124,58,237,0.04)';
                    e.currentTarget.style.color='var(--color-text-secondary)';
                    e.currentTarget.style.transform='translateX(0)';
                  }}
                >
                  <div style={{
                    width:32, height:32, borderRadius:8,
                    background:`rgba(124,58,237,0.08)`,
                    display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0,
                  }}>
                    <Icon size={16} color={action.color}/>
                  </div>
                  {action.label}
                </button>
              );
            })}
          </div>

          {/* Mini summary */}
          <div style={{
            marginTop:20, padding:'12px 14px',
            background:'rgba(124,58,237,0.04)',
            border:'1px solid rgba(124,58,237,0.08)',
            borderRadius:10,
          }}>
            <p style={{ fontSize:'0.6875rem', color:'var(--color-text-muted)', fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase', marginBottom:6 }}>
              System Status
            </p>
            {[
              { label:'API Health',     val:'Online',  color:'#059669' },
              { label:'DB Connection',  val:'Active',  color:'#059669' },
              { label:'Last Backup',    val:'2h ago',  color:'var(--color-text-muted)' },
            ].map(s => (
              <div key={s.label} style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                <span style={{ fontSize:'0.75rem', color:'var(--color-text-muted)' }}>{s.label}</span>
                <span style={{ fontSize:'0.75rem', color:s.color, fontWeight:600 }}>{s.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
