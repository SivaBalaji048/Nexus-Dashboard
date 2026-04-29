/* ResourceStatusBadge — category and status variants */
const statusConfig = {
  Available:   { cls: 'badge-success', dot: '#10b981' },
  'In Use':    { cls: 'badge-info',    dot: '#7c3aed' },
  'Low Stock': { cls: 'badge-warning', dot: '#f59e0b' },
  Unavailable: { cls: 'badge-error',   dot: '#ef4444' },
};

const categoryConfig = {
  Hardware:  { cls: 'badge-default', dot: '#7c3aed' },
  Software:  { cls: 'badge-info',    dot: '#7c3aed' },
  Facility:  { cls: 'badge-success', dot: '#059669' },
  Furniture: { cls: 'badge-warning', dot: '#d97706' },
  Other:     { cls: 'badge-default', dot: '#5b5685' },
};

const ResourceStatusBadge = ({ value, type = 'status' }) => {
  const map = type === 'category' ? categoryConfig : statusConfig;
  const c   = map[value] || { cls: 'badge-default', dot: '#7c3aed' };
  return (
    <span className={`badge ${c.cls}`}>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: c.dot, display: 'inline-block' }} />
      {value}
    </span>
  );
};

export default ResourceStatusBadge;
