/* UserStatusBadge — reusable across User and Resource modules */
const config = {
  Active:      { cls: 'badge-success', dot: '#10b981' },
  Inactive:    { cls: 'badge-error',   dot: '#ef4444' },
  Pending:     { cls: 'badge-warning', dot: '#f59e0b' },
  Admin:       { cls: 'badge-default', dot: '#7c3aed' },
  Manager:     { cls: 'badge-info',    dot: '#7c3aed' },
  Editor:      { cls: 'badge-default', dot: '#a855f7' },
  Viewer:      { cls: 'badge-warning', dot: '#d97706' },
};

const UserStatusBadge = ({ value }) => {
  const c = config[value] || { cls: 'badge-default', dot: '#818cf8' };
  return (
    <span className={`badge ${c.cls}`}>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: c.dot, display: 'inline-block' }} />
      {value}
    </span>
  );
};

export default UserStatusBadge;
