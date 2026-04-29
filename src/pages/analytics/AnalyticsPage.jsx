import { useEffect, useRef, useMemo } from 'react';
import { gsap } from 'gsap';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis,
  Tooltip, Legend, ResponsiveContainer, XAxis, YAxis, CartesianGrid,
} from 'recharts';
import { TrendingUp, TrendingDown, Users, Package, Activity, Sparkles } from 'lucide-react';
import {
  mockUserGrowthData, mockActivityData,
  mockResourceDistribution, mockUsers, mockResources,
} from '../../constants/mockData';

/* ── Extended mock data for analytics ── */
const monthlyRevenue = [
  { month: 'Nov', users: 180, resources: 95,  tasks: 32, active: 142 },
  { month: 'Dec', users: 195, resources: 102, tasks: 41, active: 158 },
  { month: 'Jan', users: 210, resources: 108, tasks: 55, active: 171 },
  { month: 'Feb', users: 220, resources: 115, tasks: 48, active: 185 },
  { month: 'Mar', users: 235, resources: 125, tasks: 63, active: 199 },
  { month: 'Apr', users: 248, resources: 134, tasks: 42, active: 214 },
];

const roleData = [
  { role: 'Admin',   count: 1 },
  { role: 'Manager', count: 2 },
  { role: 'Editor',  count: 3 },
  { role: 'Viewer',  count: 2 },
];

const radarData = [
  { metric: 'Users',       A: 86 },
  { metric: 'Resources',   A: 73 },
  { metric: 'Activity',    A: 91 },
  { metric: 'Availability',A: 78 },
  { metric: 'Tasks',       A: 65 },
  { metric: 'Uptime',      A: 99 },
];

const weekActivity = [
  { day: 'Mon', creates: 12, updates: 18, deletes: 3 },
  { day: 'Tue', creates: 18, updates: 29, deletes: 5 },
  { day: 'Wed', creates: 14, updates: 22, deletes: 4 },
  { day: 'Thu', creates: 24, updates: 35, deletes: 7 },
  { day: 'Fri', creates: 20, updates: 31, deletes: 6 },
  { day: 'Sat', creates: 6,  updates: 14, deletes: 2 },
  { day: 'Sun', creates: 3,  updates: 8,  deletes: 1 },
];

/* ── custom tooltip ── */
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#fff',
      border: '1px solid rgba(124,58,237,0.1)',
      borderRadius: 10, padding: '10px 14px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.06)',
    }}>
      <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: 6 }}>{label}</p>
      {payload.map((p, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: p.color }} />
          <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>{p.name}:</span>
          <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: p.color }}>{p.value}</span>
        </div>
      ))}
    </div>
  );
};

/* ── KPI card ── */
const KpiCard = ({ icon: Icon, label, value, delta, color, rgb, delay }) => {
  const ref = useRef(null);
  useEffect(() => {
    gsap.fromTo(ref.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', delay }
    );
  }, []);
  const positive = delta >= 0;
  return (
    <div ref={ref} className="glass-card surface-glow" style={{ padding: '20px 22px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 10,
          background: `rgba(${rgb},0.12)`,
          border: `1px solid rgba(${rgb},0.25)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={18} color={color} />
        </div>
        <span style={{
          fontSize: '0.75rem', fontWeight: 600, padding: '3px 8px',
          borderRadius: 20,
          background: positive ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
          color: positive ? '#059669' : '#dc2626',
          border: `1px solid ${positive ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)'}`,
        }}>
          {positive ? <TrendingUp size={10} style={{ display: 'inline', marginRight: 3 }} /> : <TrendingDown size={10} style={{ display: 'inline', marginRight: 3 }} />}
          {positive ? '+' : ''}{delta}%
        </span>
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 800, color, lineHeight: 1 }}>
        {value}
      </div>
      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 6 }}>{label}</div>
    </div>
  );
};

/* ── chart card wrapper ── */
const ChartCard = ({ title, subtitle, children, style = {} }) => {
  const ref = useRef(null);
  useEffect(() => {
    gsap.fromTo(ref.current,
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.3 }
    );
  }, []);
  return (
    <div ref={ref} className="glass-card" style={{ padding: '22px 24px', ...style }}>
      <div style={{ marginBottom: 18 }}>
        <h3 className="text-h3" style={{ marginBottom: 3 }}>{title}</h3>
        {subtitle && <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>{subtitle}</p>}
      </div>
      {children}
    </div>
  );
};

/* ── Insight pill ── */
const Insight = ({ icon, text, color }) => (
  <div style={{
    display: 'flex', alignItems: 'flex-start', gap: 10,
    padding: '10px 14px',
    background: `rgba(${color},0.06)`,
    border: `1px solid rgba(${color},0.15)`,
    borderRadius: 10, marginBottom: 8,
  }}>
    <span style={{ fontSize: '1rem', flexShrink: 0 }}>{icon}</span>
    <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>{text}</p>
  </div>
);

/* ── Main ── */
const AnalyticsPage = () => {
  const headerRef = useRef(null);
  useEffect(() => {
    gsap.fromTo(headerRef.current,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }
    );
  }, []);

  const activeUsers   = mockUsers.filter(u => u.status === 'Active').length;
  const availRes      = mockResources.filter(r => r.status === 'Available').length;
  const lowStockCount = mockResources.filter(r => r.status === 'Low Stock').length;

  return (
    <div>
      {/* Header */}
      <div ref={headerRef} style={{ marginBottom: 28 }}>
        <p className="text-section-label" style={{ marginBottom: 4 }}>Insights</p>
        <h2 className="text-h2">Analytics Overview</h2>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginTop: 4 }}>
          Live performance metrics and organizational trends — updated in real time.
        </p>
      </div>

      {/* KPI strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 16, marginBottom: 24 }}>
        <KpiCard icon={Users}    label="Total Users"      value="248" delta={12.5}  color="#7c3aed" rgb="124,58,237"  delay={0.05} />
        <KpiCard icon={Package}  label="Resources"        value="134" delta={8.3}   color="#f97316" rgb="249,115,22"   delay={0.1}  />
        <KpiCard icon={Activity} label="Active Users"     value={activeUsers}  delta={5.2}  color="#059669" rgb="16,185,129"  delay={0.15} />
        <KpiCard icon={Sparkles} label="Tasks Completed"  value="42"  delta={-3.2} color="#d97706" rgb="245,158,11"  delay={0.2}  />
      </div>

      {/* Row 1 — Area + Pie */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 20 }}>
        <ChartCard title="Growth Trends" subtitle="Users & Resources over 6 months">
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={monthlyRevenue}>
              <defs>
                <linearGradient id="gU" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#7c3aed" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gR" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#f97316" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gA" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#10b981" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,58,237,0.06)" />
              <XAxis dataKey="month" stroke="#8f8bb0" tick={{ fontSize: 11 }} />
              <YAxis stroke="#8f8bb0" tick={{ fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="users"     stroke="#7c3aed" fill="url(#gU)" strokeWidth={2.5} dot={false} name="Users" />
              <Area type="monotone" dataKey="resources" stroke="#f97316" fill="url(#gR)" strokeWidth={2.5} dot={false} name="Resources" />
              <Area type="monotone" dataKey="active"    stroke="#10b981" fill="url(#gA)" strokeWidth={2}   dot={false} name="Active Users" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Resource Mix" subtitle="Distribution by category">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={mockResourceDistribution}
                cx="50%" cy="45%"
                innerRadius={60} outerRadius={90}
                paddingAngle={3} dataKey="value"
              >
                {mockResourceDistribution.map((e, i) => (
                  <Cell key={i} fill={e.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
            {mockResourceDistribution.map(e => (
              <div key={e.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: e.color }} />
                  <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>{e.name}</span>
                </div>
                <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: e.color }}>{e.value}%</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Row 2 — Stacked Bar + Radar */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        <ChartCard title="Weekly Activity" subtitle="Creates, updates & deletes per day">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weekActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,58,237,0.06)" />
              <XAxis dataKey="day" stroke="#8f8bb0" tick={{ fontSize: 11 }} />
              <YAxis stroke="#8f8bb0" tick={{ fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="creates" fill="#7c3aed" name="Creates" radius={[3,3,0,0]} stackId="a" />
              <Bar dataKey="updates" fill="#f97316" name="Updates" radius={[0,0,0,0]} stackId="a" />
              <Bar dataKey="deletes" fill="#ef4444" name="Deletes" radius={[3,3,0,0]} stackId="a" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="System Health Radar" subtitle="Performance across key operational metrics">
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(124,58,237,0.1)" />
              <PolarAngleAxis dataKey="metric" tick={{ fill: '#8f8bb0', fontSize: 11 }} />
              <Radar
                name="Health" dataKey="A"
                stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.15} strokeWidth={2}
              />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Row 3 — Role Distribution + AI Insights */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        <ChartCard title="User Role Breakdown" subtitle="Current team role distribution">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={roleData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,58,237,0.06)" horizontal={false} />
              <XAxis type="number" stroke="#8f8bb0" tick={{ fontSize: 11 }} />
              <YAxis dataKey="role" type="category" stroke="#8f8bb0" tick={{ fontSize: 11 }} width={60} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" name="Users" radius={[0,6,6,0]}>
                {roleData.map((_, i) => (
                  <Cell key={i} fill={['#7c3aed','#f97316','#a855f7','#f472b6'][i]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="AI-Generated Insights" subtitle="Smart observations from your data">
          <div style={{ paddingTop: 4 }}>
            <Insight icon="📈" text={`User count grew 37.8% over 6 months — strong acquisition velocity.`} color="124,58,237" />
            <Insight icon="⚠️" text={`${lowStockCount} resource${lowStockCount !== 1 ? 's' : ''} at low stock — consider restocking to prevent availability gaps.`} color="245,158,11" />
            <Insight icon="✅" text={`${activeUsers} of ${mockUsers.length} users are active (${Math.round(activeUsers/mockUsers.length*100)}% activation rate) — healthy engagement.`} color="16,185,129" />
            <Insight icon="🔵" text={`Thursday shows peak admin activity — schedule maintenance outside this window.`} color="124,58,237" />
          </div>
        </ChartCard>
      </div>

      {/* Row 4 — Line trend + summary stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
        <ChartCard title="Monthly Task Completion" subtitle="Tasks closed vs opened trend">
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={monthlyRevenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,58,237,0.06)" />
              <XAxis dataKey="month" stroke="#8f8bb0" tick={{ fontSize: 11 }} />
              <YAxis stroke="#8f8bb0" tick={{ fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="tasks"  stroke="#f59e0b" strokeWidth={2.5} dot={{ fill: '#f59e0b', r: 3 }} name="Tasks" />
              <Line type="monotone" dataKey="active" stroke="#10b981" strokeWidth={2}   dot={false} name="Active Users" strokeDasharray="6 3" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Summary" subtitle="At-a-glance snapshot">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 4 }}>
            {[
              { label: 'User Growth (6mo)',     value: '+37.8%', color: '#7c3aed' },
              { label: 'Resource Utilization',  value: `${Math.round(availRes/mockResources.length*100)}%`,  color: '#f97316' },
              { label: 'Low Stock Items',        value: `${lowStockCount} items`,    color: '#d97706' },
              { label: 'System Uptime',          value: '99.9%',  color: '#059669' },
              { label: 'Avg Daily Actions',      value: '46/day', color: '#a855f7' },
            ].map(s => (
              <div key={s.label} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '8px 0',
                borderBottom: '1px solid var(--color-border)',
              }}>
                <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>{s.label}</span>
                <span style={{ fontSize: '0.875rem', fontWeight: 700, color: s.color }}>{s.value}</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>
    </div>
  );
};

export default AnalyticsPage;
