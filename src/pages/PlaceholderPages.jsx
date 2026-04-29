const placeholderStyle = {
  minHeight: '60vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 12,
};

export const UsersPage = () => (
  <div style={placeholderStyle}>
    <p className="text-section-label">Module</p>
    <h2 className="text-h2 gradient-text">User Management</h2>
    <p style={{ color: 'var(--color-text-muted)' }}>Full CRUD coming in Phase 3</p>
  </div>
);

export const ResourcesPage = () => (
  <div style={placeholderStyle}>
    <p className="text-section-label">Module</p>
    <h2 className="text-h2 gradient-text">Resource Management</h2>
    <p style={{ color: 'var(--color-text-muted)' }}>Full CRUD coming in Phase 4</p>
  </div>
);

export const AnalyticsPage = () => (
  <div style={placeholderStyle}>
    <p className="text-section-label">Module</p>
    <h2 className="text-h2 gradient-text">Analytics</h2>
    <p style={{ color: 'var(--color-text-muted)' }}>Deep analytics coming in Phase 5</p>
  </div>
);

export const SettingsPage = () => (
  <div style={placeholderStyle}>
    <p className="text-section-label">Module</p>
    <h2 className="text-h2 gradient-text">Settings</h2>
    <p style={{ color: 'var(--color-text-muted)' }}>Admin settings panel placeholder</p>
  </div>
);
