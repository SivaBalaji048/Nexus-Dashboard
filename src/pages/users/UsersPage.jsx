import { useState, useEffect, useRef, useMemo } from 'react';
import { gsap } from 'gsap';
import {
  UserPlus, Search, Filter, Users, UserCheck,
  UserX, Clock, RefreshCw, X, ChevronDown,
} from 'lucide-react';
import { userService } from '../../services/userService';
import { useToast } from '../../store/ToastContext';
import { USER_ROLES, USER_STATUSES } from '../../constants/mockData';
import UserTable from '../../components/users/UserTable';
import UserFormModal from '../../components/users/UserFormModal';
import ConfirmDeleteModal from '../../components/users/ConfirmDeleteModal';

/* ── metric strip ── */
const MetricCard = ({ icon: Icon, label, value, color, glow }) => (
  <div className="glass-card" style={{ padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 12 }}>
    <div style={{
      width: 38, height: 38, borderRadius: 10, flexShrink: 0,
      background: `rgba(${glow},0.12)`,
      border: `1px solid rgba(${glow},0.25)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <Icon size={18} color={color} />
    </div>
    <div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.375rem', fontWeight: 700, color, lineHeight: 1 }}>
        {value}
      </div>
      <div style={{ fontSize: '0.6875rem', color: 'var(--color-text-muted)', marginTop: 3 }}>{label}</div>
    </div>
  </div>
);

/* ── page ── */
const UsersPage = () => {
  const { addToast } = useToast();

  /* data state */
  const [users,   setUsers]   = useState([]);
  const [loading, setLoading] = useState(true);

  /* UI state */
  const [search,     setSearch]     = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statFilter, setStatFilter] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  /* modal state */
  const [formModal,   setFormModal]   = useState({ open: false, user: null });
  const [deleteModal, setDeleteModal] = useState({ open: false, user: null });
  const [saving,  setSaving]  = useState(false);
  const [deleting, setDeleting] = useState(false);

  /* refs */
  const headerRef  = useRef(null);
  const metricsRef = useRef(null);
  const tableRef   = useRef(null);

  /* load */
  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await userService.getAll();
      setUsers(res.data);
    } catch {
      addToast('Failed to load users', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  /* entrance animation */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headerRef.current,
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }
      );
      gsap.fromTo(metricsRef.current?.children || [],
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out', delay: 0.15 }
      );
      gsap.fromTo(tableRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', delay: 0.3 }
      );
    });
    return () => ctx.revert();
  }, []);

  /* filtered list */
  const filtered = useMemo(() => {
    return users.filter(u => {
      const q = search.toLowerCase();
      const matchSearch = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
      const matchRole   = !roleFilter || u.role === roleFilter;
      const matchStatus = !statFilter || u.status === statFilter;
      return matchSearch && matchRole && matchStatus;
    });
  }, [users, search, roleFilter, statFilter]);

  /* metrics */
  const metrics = useMemo(() => ({
    total:    users.length,
    active:   users.filter(u => u.status === 'Active').length,
    inactive: users.filter(u => u.status === 'Inactive').length,
    pending:  users.filter(u => u.status === 'Pending').length,
  }), [users]);

  /* CRUD handlers */
  const handleSave = async (formData) => {
    setSaving(true);
    try {
      if (formModal.user) {
        await userService.update(formModal.user.id, formData);
        addToast(`${formData.name} updated successfully`, 'success');
      } else {
        await userService.create(formData);
        addToast(`${formData.name} created successfully`, 'success');
      }
      await loadUsers();
      setFormModal({ open: false, user: null });
    } catch {
      addToast('Something went wrong. Try again.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await userService.delete(deleteModal.user.id);
      addToast(`${deleteModal.user.name} deleted`, 'success');
      await loadUsers();
      setDeleteModal({ open: false, user: null });
    } catch {
      addToast('Delete failed. Try again.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const clearFilters = () => { setSearch(''); setRoleFilter(''); setStatFilter(''); };
  const hasFilters   = search || roleFilter || statFilter;

  return (
    <div>
      {/* ── Header ─────────────────────────────── */}
      <div ref={headerRef} style={{ marginBottom: 24 }}>
        <div className="section-header">
          <div>
            <p className="text-section-label" style={{ marginBottom: 4 }}>Management</p>
            <h2 className="text-h2">User Management</h2>
          </div>
          <button
            className="btn btn-primary"
            style={{ gap: 8 }}
            onClick={() => setFormModal({ open: true, user: null })}
          >
            <UserPlus size={16} /> Add User
          </button>
        </div>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
          Create, manage, and monitor all user accounts across your organization.
        </p>
      </div>

      {/* ── Metrics Strip ──────────────────────── */}
      <div
        ref={metricsRef}
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))', gap: 14, marginBottom: 24 }}
      >
        <MetricCard icon={Users}     label="Total Users"   value={metrics.total}    color="#7c3aed" glow="124,58,237" />
        <MetricCard icon={UserCheck} label="Active"        value={metrics.active}   color="#059669" glow="16,185,129" />
        <MetricCard icon={UserX}     label="Inactive"      value={metrics.inactive} color="#dc2626" glow="239,68,68"  />
        <MetricCard icon={Clock}     label="Pending"       value={metrics.pending}  color="#d97706" glow="245,158,11" />
      </div>

      {/* ── Table Card ─────────────────────────── */}
      <div ref={tableRef} className="glass-card" style={{ overflow: 'hidden' }}>

        {/* Toolbar */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--color-border)',
          display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap',
        }}>
          {/* Search */}
          <div style={{ position: 'relative', flex: '1 1 240px', minWidth: 200 }}>
            <Search
              size={15}
              style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }}
            />
            <input
              type="text"
              className="input-field"
              style={{ paddingLeft: 38, paddingTop: 9, paddingBottom: 9 }}
              placeholder="Search by name or email…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center' }}
              >
                <X size={13} />
              </button>
            )}
          </div>

          {/* Filter toggle */}
          <button
            className={`btn ${showFilters ? 'btn-secondary' : 'btn-ghost'} btn-sm`}
            style={{ gap: 6 }}
            onClick={() => setShowFilters(s => !s)}
          >
            <Filter size={13} />
            Filters
            {(roleFilter || statFilter) && (
              <span style={{
                width: 6, height: 6, borderRadius: '50%', background: '#7c3aed',
              }} />
            )}
          </button>

          {/* Clear */}
          {hasFilters && (
            <button className="btn btn-ghost btn-sm" style={{ gap: 6, color: '#dc2626' }} onClick={clearFilters}>
              <X size={12} /> Clear
            </button>
          )}

          {/* Refresh */}
          <button
            className="btn btn-ghost btn-sm"
            style={{ gap: 6, marginLeft: 'auto' }}
            onClick={loadUsers}
            disabled={loading}
          >
            <RefreshCw size={13} style={{ animation: loading ? 'spin 0.8s linear infinite' : 'none' }} />
            Refresh
          </button>

          {/* Count */}
          <span style={{
            fontSize: '0.8125rem', color: 'var(--color-text-muted)',
            padding: '6px 12px',
            background: 'rgba(124,58,237,0.06)',
            borderRadius: 20,
            border: '1px solid rgba(124,58,237,0.12)',
          }}>
            {filtered.length} / {users.length}
          </span>
        </div>

        {/* Filter row */}
        {showFilters && (
          <div style={{
            padding: '12px 20px',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap',
            background: 'rgba(124,58,237,0.03)',
          }}>
            <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>Filter by:</span>

            {/* Role filter */}
            <div style={{ position: 'relative' }}>
              <select
                className="select-field"
                style={{ minWidth: 140, paddingTop: 8, paddingBottom: 8 }}
                value={roleFilter}
                onChange={e => setRoleFilter(e.target.value)}
              >
                <option value="">All Roles</option>
                {USER_ROLES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            {/* Status filter */}
            <div style={{ position: 'relative' }}>
              <select
                className="select-field"
                style={{ minWidth: 150, paddingTop: 8, paddingBottom: 8 }}
                value={statFilter}
                onChange={e => setStatFilter(e.target.value)}
              >
                <option value="">All Statuses</option>
                {USER_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        )}

        {/* Table */}
        <UserTable
          users={filtered}
          loading={loading}
          onEdit={u => setFormModal({ open: true, user: u })}
          onDelete={u => setDeleteModal({ open: true, user: u })}
        />

        {/* Pagination hint */}
        {!loading && filtered.length > 0 && (
          <div style={{
            padding: '12px 20px',
            borderTop: '1px solid var(--color-border)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>
              Showing {filtered.length} of {users.length} users
            </span>
            <div style={{ display: 'flex', gap: 6 }}>
              {[1].map(p => (
                <button key={p} style={{
                  width: 30, height: 30, borderRadius: 6,
                  background: 'rgba(124,58,237,0.1)',
                  border: '1px solid rgba(124,58,237,0.2)',
                  color: '#7c3aed', fontSize: '0.8125rem', fontWeight: 600,
                  cursor: 'pointer',
                }}>
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Modals ─────────────────────────────── */}
      {formModal.open && (
        <UserFormModal
          user={formModal.user}
          onSave={handleSave}
          onClose={() => setFormModal({ open: false, user: null })}
          loading={saving}
        />
      )}

      {deleteModal.open && (
        <ConfirmDeleteModal
          user={deleteModal.user}
          onConfirm={handleDelete}
          onCancel={() => setDeleteModal({ open: false, user: null })}
          loading={deleting}
        />
      )}

      {/* spin keyframe */}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default UsersPage;
