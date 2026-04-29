import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Edit2, Trash2, MoreHorizontal, ChevronUp, ChevronDown } from 'lucide-react';
import UserStatusBadge from './UserStatusBadge';

/* ── Skeleton row ── */
const SkeletonRow = () => (
  <tr>
    {[40, 160, 120, 80, 80, 90, 60].map((w, i) => (
      <td key={i} style={{ padding: '14px 16px' }}>
        <div className="skeleton" style={{ height: 14, width: w, borderRadius: 6 }} />
      </td>
    ))}
  </tr>
);

/* ── Action menu ── */
const ActionMenu = ({ user, onEdit, onDelete }) => {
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
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    // use mousedown with a small delay so click handlers fire first
    const timer = setTimeout(() => document.addEventListener('mousedown', close), 0);
    return () => { clearTimeout(timer); document.removeEventListener('mousedown', close); };
  }, [open]);

  return (
    <div ref={wrapperRef} style={{ position: 'relative', display: 'inline-block' }}>
      <button
        className="btn btn-ghost btn-sm"
        style={{ padding: '6px 8px', borderRadius: 8 }}
        onClick={() => setOpen(o => !o)}
      >
        <MoreHorizontal size={16} />
      </button>
      {open && (
        <div
          ref={menuRef}
          style={{
            position: 'absolute', right: 0, top: '110%', zIndex: 100,
            background: '#fff',
            border: '1px solid var(--color-border-bright)',
            borderRadius: 10, overflow: 'hidden',
            minWidth: 140, boxShadow: '0 12px 40px rgba(0,0,0,0.1)',
          }}
        >
          <button
            style={{
              display: 'flex', alignItems: 'center', gap: 9,
              width: '100%', padding: '10px 14px',
              background: 'transparent', border: 'none', cursor: 'pointer',
              color: 'var(--color-text-secondary)', fontSize: '0.875rem', fontWeight: 500,
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(124,58,237,0.06)'; e.currentTarget.style.color = '#7c3aed'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--color-text-secondary)'; }}
            onMouseDown={e => e.stopPropagation()}
            onClick={() => { setOpen(false); onEdit(user); }}
          >
            <Edit2 size={14} /> Edit User
          </button>
          <div style={{ height: 1, background: 'var(--color-border)', margin: '0 10px' }} />
          <button
            style={{
              display: 'flex', alignItems: 'center', gap: 9,
              width: '100%', padding: '10px 14px',
              background: 'transparent', border: 'none', cursor: 'pointer',
              color: '#dc2626', fontSize: '0.875rem', fontWeight: 500,
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.08)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
            onMouseDown={e => e.stopPropagation()}
            onClick={() => { setOpen(false); onDelete(user); }}
          >
            <Trash2 size={14} /> Delete
          </button>
        </div>
      )}
    </div>
  );
};


/* ── Main table ── */
const UserTable = ({ users, loading, onEdit, onDelete }) => {
  const tbodyRef = useRef(null);

  useEffect(() => {
    if (loading || !tbodyRef.current) return;
    const rows = tbodyRef.current.querySelectorAll('tr.data-row');
    if (!rows.length) return;
    gsap.fromTo(rows,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out', stagger: 0.04 }
    );
  }, [users, loading]);

  /* empty state */
  if (!loading && users.length === 0) {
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
        }}>👥</div>
        <p style={{ fontFamily: 'var(--font-display)', fontWeight: 600, color: 'var(--color-text-primary)' }}>
          No users found
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
          Try adjusting your search or filters, or add a new user.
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
            <th>User</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Joined</th>
            <th style={{ textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody ref={tbodyRef}>
          {loading
            ? Array(5).fill(0).map((_, i) => <SkeletonRow key={i} />)
            : users.map((u, idx) => (
              <tr key={u.id} className="data-row">
                <td>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 34, height: 34, borderRadius: '50%', flexShrink: 0,
                      background: `linear-gradient(135deg, hsl(${(idx * 47 + 220) % 360},70%,55%), hsl(${(idx * 47 + 260) % 360},80%,65%))`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.6875rem', fontWeight: 700, color: '#fff',
                    }}>
                      {u.name.slice(0, 2).toUpperCase()}
                    </div>
                    <span style={{ fontWeight: 600, color: 'var(--color-text-primary)', fontSize: '0.875rem' }}>
                      {u.name}
                    </span>
                  </div>
                </td>
                <td style={{ fontSize: '0.8125rem' }}>{u.email}</td>
                <td><UserStatusBadge value={u.role} /></td>
                <td><UserStatusBadge value={u.status} /></td>
                <td style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>{u.createdAt}</td>
                <td style={{ textAlign: 'right' }}>
                  <ActionMenu user={u} onEdit={onEdit} onDelete={onDelete} />
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
