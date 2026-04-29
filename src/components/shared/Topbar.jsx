import { useLocation } from 'react-router-dom';
import { Menu, Bell, Search } from 'lucide-react';
import { useAuth } from '../../store/AuthContext';

const pageTitles = {
  '/dashboard': { title: 'Dashboard', sub: 'Welcome back, let\'s manage your operations' },
  '/users': { title: 'User Management', sub: 'Create, manage, and monitor all user accounts' },
  '/resources': { title: 'Resource Management', sub: 'Track and control your organization\'s assets' },
  '/analytics': { title: 'Analytics', sub: 'Insights and trends across all modules' },
  '/settings': { title: 'Settings', sub: 'Configure your admin preferences' },
};

const Topbar = ({ onMenuToggle }) => {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const pageInfo = pageTitles[pathname] || { title: 'Nexus Admin', sub: '' };

  return (
    <header className="topbar" style={{ justifyContent: 'space-between' }}>
      {/* Left — Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <button
          onClick={onMenuToggle}
          style={{
            display: 'none',
            background: 'transparent',
            border: 'none',
            color: 'var(--color-text-secondary)',
            cursor: 'pointer',
            padding: 4,
          }}
          className="mobile-menu-btn"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.125rem',
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            lineHeight: 1.2,
          }}>
            {pageInfo.title}
          </h1>
          <p style={{
            fontSize: '0.75rem',
            color: 'var(--color-text-muted)',
            marginTop: 2,
            display: 'none',
          }}
            className="topbar-sub"
          >
            {pageInfo.sub}
          </p>
        </div>
      </div>

      {/* Right — Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* Search */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: 'rgba(124,58,237,0.04)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          padding: '7px 12px',
          cursor: 'text',
        }}>
          <Search size={14} color="var(--color-text-muted)" />
          <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>
            Quick search...
          </span>
          <kbd style={{
            fontSize: '0.625rem',
            padding: '1px 5px',
            background: 'rgba(124,58,237,0.06)',
            borderRadius: 4,
            color: 'var(--color-text-muted)',
            border: '1px solid var(--color-border)',
          }}>
            ⌘K
          </kbd>
        </div>

        {/* Notifications */}
        <button style={{
          position: 'relative',
          background: 'rgba(124,58,237,0.04)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          padding: 8,
          cursor: 'pointer',
          color: 'var(--color-text-secondary)',
          transition: 'all 0.2s ease',
          display: 'flex',
          alignItems: 'center',
        }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(124,58,237,0.1)'; e.currentTarget.style.color = '#7c3aed'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(124,58,237,0.04)'; e.currentTarget.style.color = 'var(--color-text-secondary)'; }}
        >
          <Bell size={16} />
          <span style={{
            position: 'absolute', top: 6, right: 6,
            width: 6, height: 6,
            background: '#f97316', borderRadius: '50%',
            border: '1px solid #fff',
          }} />
        </button>

        {/* Avatar */}
        {user && (
          <div style={{
            width: 34, height: 34,
            background: 'linear-gradient(135deg, #7c3aed, #f97316)',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '0.75rem', fontWeight: 700, color: '#fff',
            cursor: 'pointer',
            border: '2px solid rgba(124,58,237,0.2)',
          }}>
            {user.avatar || user.name?.slice(0, 2).toUpperCase()}
          </div>
        )}
      </div>
    </header>
  );
};

export default Topbar;
