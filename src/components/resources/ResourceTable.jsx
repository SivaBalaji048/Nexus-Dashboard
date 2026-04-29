import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Edit2, Trash2, MoreHorizontal } from 'lucide-react';
import ResourceStatusBadge from './ResourceStatusBadge';

const CAT_ICONS = {
  Hardware: '💻', Software: '📦',
  Facility: '🏢', Furniture: '🪑', Other: '📋',
};

/* ── Skeleton ── */
const SkeletonRow = () => (
  <tr>
    {[36, 200, 90, 60, 70, 90, 60].map((w, i) => (
      <td key={i} style={{ padding: '14px 16px' }}>
        <div className="skeleton" style={{ height: 14, width: w, borderRadius: 6 }} />
      </td>
    ))}
  </tr>
);

/* ── Action Menu ── */
const ActionMenu = ({ resource, onEdit, onDelete }) => {
  const [open, setOpen] = useState(false);
  const menuRef    = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    gsap.fromTo(menuRef.current,
      { opacity: 0, scale: 0.9, y: -6 },
      { opacity: 1, scale: 1, y: 0, duration: 0.2, ease: 'power2.out' }
    );
    const close = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) setOpen(false);
    };
    const timer = setTimeout(() => document.addEventListener('mousedown', close), 0);
    return () => { clearTimeout(timer); document.removeEventListener('mousedown', close); };
  }, [open]);

  return (
    <div ref={wrapperRef} style={{ position: 'relative', display: 'inline-block' }}>
      <button className="btn btn-ghost btn-sm" style={{ padding: '6px 8px', borderRadius: 8 }} onClick={() => setOpen(o => !o)}>
        <MoreHorizontal size={16} />
      </button>
      {open && (
        <div ref={menuRef} style={{
          position: 'absolute', right: 0, top: '110%', zIndex: 100,
          background: '#fff',
          border: '1px solid var(--color-border-bright)',
          borderRadius: 10, overflow: 'hidden',
          minWidth: 150, boxShadow: '0 12px 40px rgba(0,0,0,0.1)',
        }}>
          {[
            { label: 'Edit Resource', icon: Edit2,  color: null,     hoverBg: 'rgba(124,58,237,0.06)',  hoverColor: '#7c3aed', action: onEdit  },
            { label: 'Delete',        icon: Trash2, color: '#dc2626', hoverBg: 'rgba(239,68,68,0.06)', hoverColor: '#dc2626', action: onDelete },
          ].map(({ label, icon: Icon, color, hoverBg, hoverColor, action }) => (
            <button
              key={label}
              style={{
                display: 'flex', alignItems: 'center', gap: 9,
                width: '100%', padding: '10px 14px',
                background: 'transparent', border: 'none', cursor: 'pointer',
                color: color || 'var(--color-text-secondary)',
                fontSize: '0.875rem', fontWeight: 500,
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = hoverBg; e.currentTarget.style.color = hoverColor; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = color || 'var(--color-text-secondary)'; }}
              onMouseDown={e => e.stopPropagation()}
              onClick={() => { setOpen(false); action(resource); }}
            >
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

/* ── Quantity bar ── */
const QuantityBar = ({ quantity, status }) => {
  const isLow  = status === 'Low Stock';
  const isNone = status === 'Unavailable' || quantity === 0;
  const color  = isNone ? '#ef4444' : isLow ? '#f59e0b' : '#10b981';
  const pct    = Math.min(100, (quantity / 50) * 100);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ fontSize: '0.875rem', fontWeight: 600, color, minWidth: 28 }}>{quantity}</span>
      <div style={{ flex: 1, height: 4, background: 'rgba(124,58,237,0.08)', borderRadius: 2, minWidth: 50 }}>
        <div style={{
          height: '100%', borderRadius: 2,
          width: `${pct}%`,
          background: color,
          boxShadow: `0 0 6px ${color}`,
          transition: 'width 0.4s ease',
        }} />
      </div>
    </div>
  );
};

/* ── Main table ── */
const ResourceTable = ({ resources, loading, onEdit, onDelete }) => {
  const tbodyRef = useRef(null);

  useEffect(() => {
    if (loading || !tbodyRef.current) return;
    const rows = tbodyRef.current.querySelectorAll('tr.res-row');
    if (!rows.length) return;
    gsap.fromTo(rows,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out', stagger: 0.04 }
    );
  }, [resources, loading]);

  if (!loading && resources.length === 0) {
    return (
      <div style={{
        padding: '64px 24px', textAlign: 'center',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
      }}>
        <div style={{
          width: 56, height: 56, borderRadius: 16,
          background: 'rgba(124,58,237,0.06)',
          border: '1px solid rgba(124,58,237,0.12)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.5rem',
        }}>📦</div>
        <p style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>No resources found</p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
          Try adjusting your filters or add a new resource.
        </p>
      </div>
    );
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="data-table">
        <thead>
          <tr>
            <th style={{ width: 48 }}>#</th>
            <th>Resource</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Status</th>
            <th>Last Updated</th>
            <th style={{ textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody ref={tbodyRef}>
          {loading
            ? Array(5).fill(0).map((_, i) => <SkeletonRow key={i} />)
            : resources.map((r, idx) => (
              <tr key={r.id} className="res-row">
                <td>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 34, height: 34, borderRadius: 9, flexShrink: 0,
                      background: 'linear-gradient(135deg, rgba(124,58,237,0.08), rgba(249,115,22,0.08))',
                      border: '1px solid rgba(124,58,237,0.12)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1rem',
                    }}>
                      {CAT_ICONS[r.category] || '📋'}
                    </div>
                    <span style={{ fontWeight: 600, color: 'var(--color-text-primary)', fontSize: '0.875rem' }}>
                      {r.title}
                    </span>
                  </div>
                </td>
                <td><ResourceStatusBadge value={r.category} type="category" /></td>
                <td style={{ minWidth: 110 }}>
                  <QuantityBar quantity={r.quantity} status={r.status} />
                </td>
                <td><ResourceStatusBadge value={r.status} type="status" /></td>
                <td style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>{r.lastUpdated}</td>
                <td style={{ textAlign: 'right' }}>
                  <ActionMenu resource={r} onEdit={onEdit} onDelete={onDelete} />
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  );
};

export default ResourceTable;
