import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import {
  User, Bell, Shield, Palette, Globe, Key,
  Moon, Sun, Monitor, Save, Check, ChevronRight,
  Zap, LogOut, Mail, Phone, MapPin,
} from 'lucide-react';
import { useAuth } from '../../store/AuthContext';
import { useToast } from '../../store/ToastContext';

/* ── Section header ── */
const SectionTitle = ({ icon: Icon, title, subtitle }) => (
  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 24 }}>
    <div style={{
      width: 38, height: 38, borderRadius: 10, flexShrink: 0,
      background: 'rgba(99,102,241,0.1)',
      border: '1px solid rgba(99,102,241,0.2)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <Icon size={17} color="#818cf8" />
    </div>
    <div>
      <h3 className="text-h3">{title}</h3>
      {subtitle && <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginTop: 2 }}>{subtitle}</p>}
    </div>
  </div>
);

/* ── Toggle switch ── */
const Toggle = ({ value, onChange, label, description }) => (
  <div style={{
    display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
    padding: '14px 0',
    borderBottom: '1px solid var(--color-border)',
  }}>
    <div style={{ flex: 1, marginRight: 16 }}>
      <p style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--color-text-primary)' }}>{label}</p>
      {description && <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 2 }}>{description}</p>}
    </div>
    <button
      onClick={() => onChange(!value)}
      style={{
        width: 44, height: 24, borderRadius: 12, flexShrink: 0,
        background: value ? '#6366f1' : 'rgba(255,255,255,0.08)',
        border: '1px solid',
        borderColor: value ? 'rgba(99,102,241,0.5)' : 'rgba(255,255,255,0.1)',
        cursor: 'pointer', transition: 'all 0.25s ease',
        position: 'relative',
        boxShadow: value ? '0 0 12px rgba(99,102,241,0.4)' : 'none',
      }}
    >
      <div style={{
        position: 'absolute', top: 2, left: value ? 22 : 2,
        width: 18, height: 18, borderRadius: '50%',
        background: '#fff', transition: 'left 0.25s ease',
        boxShadow: '0 1px 4px rgba(0,0,0,0.4)',
      }} />
    </button>
  </div>
);

/* ── Settings section card ── */
const SettingsCard = ({ children, style = {} }) => (
  <div className="glass-card" style={{ padding: '24px 26px', ...style }}>
    {children}
  </div>
);

const SettingsPage = () => {
  const { user } = useAuth();
  const { addToast } = useToast();
  const headerRef = useRef(null);

  /* form state */
  const [profile, setProfile] = useState({
    name:  'Alex Morgan',
    email: 'alex.morgan@nexus.io',
    phone: '+1 (555) 012-3456',
    location: 'San Francisco, CA',
    bio:   'Senior Admin managing organizational resources and user workflows.',
  });

  /* notification prefs */
  const [notifs, setNotifs] = useState({
    emailAlerts:    true,
    pushNotifs:     true,
    weeklyReport:   false,
    lowStockAlerts: true,
    userActivity:   true,
    systemUpdates:  false,
  });

  /* appearance */
  const [appearance, setAppearance] = useState({
    theme:       'dark',
    density:     'comfortable',
    animations:  true,
    compactMode: false,
    sidebarCollapsed: false,
  });

  /* security */
  const [security, setSecurity] = useState({
    twoFactor:      false,
    sessionTimeout: '30',
    loginAlerts:    true,
  });

  const [activeTab, setActiveTab] = useState('profile');
  const [saving, setSaving] = useState(false);
  const [saved,  setSaved]  = useState(false);

  useEffect(() => {
    gsap.fromTo(headerRef.current,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }
    );
  }, []);

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 800));
    setSaving(false);
    setSaved(true);
    addToast('Settings saved successfully', 'success');
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs = [
    { id: 'profile',     label: 'Profile',     icon: User    },
    { id: 'appearance',  label: 'Appearance',  icon: Palette },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security',    label: 'Security',    icon: Shield  },
  ];

  return (
    <div>
      {/* Header */}
      <div ref={headerRef} style={{ marginBottom: 28 }}>
        <div className="section-header">
          <div>
            <p className="text-section-label" style={{ marginBottom: 4 }}>Admin</p>
            <h2 className="text-h2">Settings</h2>
          </div>
          <button
            className="btn btn-primary"
            style={{ gap: 8 }}
            onClick={handleSave}
            disabled={saving}
          >
            {saved ? <Check size={16} /> : <Save size={16} />}
            {saving ? 'Saving…' : saved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
          Manage your profile, preferences, notifications, and security settings.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 20, alignItems: 'start' }}>

        {/* ── Sidebar nav ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div className="glass-card" style={{ padding: '8px', overflow: 'hidden' }}>
            {tabs.map(t => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    width: '100%', padding: '10px 14px',
                    borderRadius: 8, border: 'none', cursor: 'pointer',
                    background: active ? 'rgba(99,102,241,0.15)' : 'transparent',
                    borderLeft: `2px solid ${active ? '#6366f1' : 'transparent'}`,
                    color: active ? '#818cf8' : 'var(--color-text-muted)',
                    fontSize: '0.875rem', fontWeight: active ? 600 : 400,
                    textAlign: 'left',
                    transition: 'all 0.2s',
                    marginBottom: 2,
                  }}
                >
                  <Icon size={15} />
                  {t.label}
                  {active && <ChevronRight size={13} style={{ marginLeft: 'auto', opacity: 0.6 }} />}
                </button>
              );
            })}
          </div>

          {/* Profile preview card */}
          <div className="glass-card" style={{ padding: '16px', textAlign: 'center', marginTop: 4 }}>
            <div style={{
              width: 52, height: 52, borderRadius: '50%', margin: '0 auto 10px',
              background: 'linear-gradient(135deg,#4f46e5,#06b6d4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1rem', fontWeight: 700, color: '#fff',
              boxShadow: '0 4px 16px rgba(99,102,241,0.4)',
            }}>
              AM
            </div>
            <p style={{ fontWeight: 600, fontSize: '0.875rem' }}>{profile.name}</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 2 }}>Administrator</p>
            <div style={{
              marginTop: 10, padding: '4px 10px',
              background: 'rgba(16,185,129,0.1)',
              border: '1px solid rgba(16,185,129,0.2)',
              borderRadius: 20, display: 'inline-flex', alignItems: 'center', gap: 5,
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981' }} />
              <span style={{ fontSize: '0.6875rem', color: '#34d399', fontWeight: 600 }}>Online</span>
            </div>
          </div>
        </div>

        {/* ── Tab content ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <>
              <SettingsCard>
                <SectionTitle icon={User} title="Personal Information" subtitle="Your public profile details" />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <label className="input-label" htmlFor="s-name">Full Name</label>
                    <div style={{ position: 'relative' }}>
                      <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)', pointerEvents: 'none' }}><User size={14} /></div>
                      <input id="s-name" className="input-field" style={{ paddingLeft: 36 }}
                        value={profile.name}
                        onChange={e => setProfile(p => ({ ...p, name: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="input-label" htmlFor="s-email">Email Address</label>
                    <div style={{ position: 'relative' }}>
                      <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)', pointerEvents: 'none' }}><Mail size={14} /></div>
                      <input id="s-email" className="input-field" style={{ paddingLeft: 36 }}
                        value={profile.email}
                        onChange={e => setProfile(p => ({ ...p, email: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="input-label" htmlFor="s-phone">Phone</label>
                    <div style={{ position: 'relative' }}>
                      <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)', pointerEvents: 'none' }}><Phone size={14} /></div>
                      <input id="s-phone" className="input-field" style={{ paddingLeft: 36 }}
                        value={profile.phone}
                        onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="input-label" htmlFor="s-loc">Location</label>
                    <div style={{ position: 'relative' }}>
                      <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)', pointerEvents: 'none' }}><MapPin size={14} /></div>
                      <input id="s-loc" className="input-field" style={{ paddingLeft: 36 }}
                        value={profile.location}
                        onChange={e => setProfile(p => ({ ...p, location: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>
                <div style={{ marginTop: 16 }}>
                  <label className="input-label" htmlFor="s-bio">Bio</label>
                  <textarea
                    id="s-bio"
                    className="input-field"
                    rows={3}
                    style={{ resize: 'vertical', lineHeight: 1.6 }}
                    value={profile.bio}
                    onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))}
                  />
                </div>
              </SettingsCard>

              <SettingsCard>
                <SectionTitle icon={Key} title="Account" subtitle="Role and authentication details" />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  {[
                    { label: 'Account Role',   value: 'Administrator', color: '#818cf8' },
                    { label: 'Member Since',   value: 'January 2024',  color: 'var(--color-text-secondary)' },
                    { label: 'Last Login',     value: 'Today, 11:25 AM', color: 'var(--color-text-secondary)' },
                    { label: 'Account Status', value: 'Active',        color: '#34d399' },
                  ].map(i => (
                    <div key={i.label} style={{
                      padding: '12px 14px',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 10,
                    }}>
                      <p style={{ fontSize: '0.6875rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>{i.label}</p>
                      <p style={{ fontSize: '0.875rem', fontWeight: 600, color: i.color }}>{i.value}</p>
                    </div>
                  ))}
                </div>
              </SettingsCard>
            </>
          )}

          {/* APPEARANCE TAB */}
          {activeTab === 'appearance' && (
            <SettingsCard>
              <SectionTitle icon={Palette} title="Appearance" subtitle="Customize how Nexus looks and feels" />

              {/* Theme picker */}
              <div style={{ marginBottom: 24 }}>
                <p className="input-label" style={{ marginBottom: 12 }}>Theme</p>
                <div style={{ display: 'flex', gap: 10 }}>
                  {[
                    { id: 'dark',   icon: Moon,    label: 'Dark'   },
                    { id: 'light',  icon: Sun,     label: 'Light'  },
                    { id: 'system', icon: Monitor, label: 'System' },
                  ].map(t => {
                    const TIcon = t.icon;
                    const sel = appearance.theme === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setAppearance(a => ({ ...a, theme: t.id }))}
                        style={{
                          flex: 1, padding: '12px 8px', borderRadius: 10,
                          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                          border: '1px solid',
                          borderColor: sel ? 'rgba(99,102,241,0.5)' : 'var(--color-border)',
                          background: sel ? 'rgba(99,102,241,0.1)' : 'rgba(255,255,255,0.03)',
                          cursor: 'pointer', transition: 'all 0.2s',
                          color: sel ? '#818cf8' : 'var(--color-text-muted)',
                        }}
                      >
                        <TIcon size={18} />
                        <span style={{ fontSize: '0.8125rem', fontWeight: sel ? 600 : 400 }}>{t.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Density */}
              <div style={{ marginBottom: 24 }}>
                <p className="input-label" style={{ marginBottom: 12 }}>Display Density</p>
                <div style={{ display: 'flex', gap: 10 }}>
                  {['compact', 'comfortable', 'spacious'].map(d => {
                    const sel = appearance.density === d;
                    return (
                      <button
                        key={d}
                        onClick={() => setAppearance(a => ({ ...a, density: d }))}
                        style={{
                          flex: 1, padding: '10px 8px', borderRadius: 8,
                          border: '1px solid',
                          borderColor: sel ? 'rgba(6,182,212,0.5)' : 'var(--color-border)',
                          background: sel ? 'rgba(6,182,212,0.08)' : 'rgba(255,255,255,0.02)',
                          cursor: 'pointer', transition: 'all 0.2s',
                          color: sel ? '#22d3ee' : 'var(--color-text-muted)',
                          fontSize: '0.8125rem', fontWeight: sel ? 600 : 400,
                          textTransform: 'capitalize',
                        }}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>
              </div>

              <Toggle value={appearance.animations} onChange={v => setAppearance(a => ({ ...a, animations: v }))}
                label="GSAP Animations" description="Enable smooth motion and entrance animations across the dashboard" />
              <Toggle value={appearance.compactMode} onChange={v => setAppearance(a => ({ ...a, compactMode: v }))}
                label="Compact Mode" description="Reduce padding and card spacing for a denser information layout" />
              <Toggle value={appearance.sidebarCollapsed} onChange={v => setAppearance(a => ({ ...a, sidebarCollapsed: v }))}
                label="Collapsed Sidebar" description="Start with sidebar collapsed to maximize main content area" />
            </SettingsCard>
          )}

          {/* NOTIFICATIONS TAB */}
          {activeTab === 'notifications' && (
            <SettingsCard>
              <SectionTitle icon={Bell} title="Notification Preferences" subtitle="Choose what updates you receive and how" />
              <Toggle value={notifs.emailAlerts}    onChange={v => setNotifs(n => ({ ...n, emailAlerts: v }))}
                label="Email Alerts" description="Receive important system alerts via email" />
              <Toggle value={notifs.pushNotifs}     onChange={v => setNotifs(n => ({ ...n, pushNotifs: v }))}
                label="Push Notifications" description="Real-time browser push notifications" />
              <Toggle value={notifs.weeklyReport}   onChange={v => setNotifs(n => ({ ...n, weeklyReport: v }))}
                label="Weekly Summary Report" description="Get a weekly digest of system activity every Monday" />
              <Toggle value={notifs.lowStockAlerts} onChange={v => setNotifs(n => ({ ...n, lowStockAlerts: v }))}
                label="Low Stock Alerts" description="Be notified when resources fall below safe quantity thresholds" />
              <Toggle value={notifs.userActivity}   onChange={v => setNotifs(n => ({ ...n, userActivity: v }))}
                label="User Activity" description="Alerts when users are created, modified, or deactivated" />
              <Toggle value={notifs.systemUpdates}  onChange={v => setNotifs(n => ({ ...n, systemUpdates: v }))}
                label="System Updates" description="Platform update announcements and changelogs" />
            </SettingsCard>
          )}

          {/* SECURITY TAB */}
          {activeTab === 'security' && (
            <>
              <SettingsCard>
                <SectionTitle icon={Shield} title="Security Settings" subtitle="Protect your account and organization" />
                <Toggle value={security.twoFactor}   onChange={v => setSecurity(s => ({ ...s, twoFactor: v }))}
                  label="Two-Factor Authentication" description="Add an extra layer of security with TOTP authentication" />
                <Toggle value={security.loginAlerts} onChange={v => setSecurity(s => ({ ...s, loginAlerts: v }))}
                  label="Login Alerts" description="Receive notifications for new logins to your account" />
                <div style={{ paddingTop: 16 }}>
                  <label className="input-label" htmlFor="s-timeout">Session Timeout</label>
                  <select id="s-timeout" className="select-field" style={{ maxWidth: 220 }}
                    value={security.sessionTimeout}
                    onChange={e => setSecurity(s => ({ ...s, sessionTimeout: e.target.value }))}>
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="60">1 hour</option>
                    <option value="240">4 hours</option>
                    <option value="480">8 hours</option>
                  </select>
                </div>
              </SettingsCard>

              <SettingsCard>
                <SectionTitle icon={Key} title="Change Password" subtitle="Update your account password" />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {['Current Password', 'New Password', 'Confirm New Password'].map(l => (
                    <div key={l}>
                      <label className="input-label">{l}</label>
                      <input type="password" className="input-field" placeholder="••••••••" />
                    </div>
                  ))}
                  <button className="btn btn-primary" style={{ alignSelf: 'flex-start', gap: 8 }}
                    onClick={() => addToast('Password updated successfully', 'success')}>
                    <Key size={14} /> Update Password
                  </button>
                </div>
              </SettingsCard>

              <SettingsCard style={{ border: '1px solid rgba(239,68,68,0.2)' }}>
                <SectionTitle icon={LogOut} title="Danger Zone" subtitle="Irreversible actions — proceed carefully" />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '14px 16px',
                    background: 'rgba(239,68,68,0.05)',
                    border: '1px solid rgba(239,68,68,0.15)',
                    borderRadius: 10,
                  }}>
                    <div>
                      <p style={{ fontSize: '0.875rem', fontWeight: 500 }}>Sign out all sessions</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 2 }}>
                        Immediately terminate all active login sessions
                      </p>
                    </div>
                    <button className="btn btn-danger btn-sm"
                      onClick={() => addToast('All sessions terminated', 'success')}>
                      Sign Out All
                    </button>
                  </div>
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '14px 16px',
                    background: 'rgba(239,68,68,0.05)',
                    border: '1px solid rgba(239,68,68,0.15)',
                    borderRadius: 10,
                  }}>
                    <div>
                      <p style={{ fontSize: '0.875rem', fontWeight: 500 }}>Reset dashboard data</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 2 }}>
                        Clear all local mock data and restore defaults
                      </p>
                    </div>
                    <button className="btn btn-danger btn-sm"
                      onClick={() => addToast('Data reset — refresh the page', 'success')}>
                      Reset
                    </button>
                  </div>
                </div>
              </SettingsCard>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
