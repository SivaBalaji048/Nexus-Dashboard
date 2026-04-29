import { useState, useEffect, useRef, useMemo } from 'react';
import { gsap } from 'gsap';
import {
  Plus, Search, Filter, RefreshCw, X,
  Package, CheckCircle, Clock, AlertTriangle, XCircle,
} from 'lucide-react';
import { resourceService } from '../../services/resourceService';
import { useToast } from '../../store/ToastContext';
import { RESOURCE_CATEGORIES, RESOURCE_STATUSES } from '../../constants/mockData';
import ResourceTable from '../../components/resources/ResourceTable';
import ResourceFormModal from '../../components/resources/ResourceFormModal';
import ConfirmDeleteModal from '../../components/resources/ConfirmDeleteModal';

/* ── metric card ── */
const MetricCard = ({ icon: Icon, label, value, color, rgb }) => (
  <div className="glass-card" style={{ padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 12 }}>
    <div style={{
      width: 38, height: 38, borderRadius: 10, flexShrink: 0,
      background: `rgba(${rgb},0.12)`,
      border: `1px solid rgba(${rgb},0.25)`,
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

const ResourcesPage = () => {
  const { addToast } = useToast();

  /* state */
  const [resources, setResources] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [search,  setSearch]      = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [statFilter, setStatFilter] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  /* modals */
  const [formModal,   setFormModal]   = useState({ open: false, resource: null });
  const [deleteModal, setDeleteModal] = useState({ open: false, resource: null });
  const [saving,   setSaving]   = useState(false);
  const [deleting, setDeleting] = useState(false);

  /* refs */
  const headerRef  = useRef(null);
  const metricsRef = useRef(null);
  const tableRef   = useRef(null);

  /* load */
  const loadResources = async () => {
    setLoading(true);
    try {
      const res = await resourceService.getAll();
      setResources(res.data);
    } catch {
      addToast('Failed to load resources', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadResources(); }, []);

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

  /* filtered */
  const filtered = useMemo(() => {
    return resources.filter(r => {
      const q = search.toLowerCase();
      const matchSearch = !q || r.title.toLowerCase().includes(q) || r.category.toLowerCase().includes(q);
      const matchCat    = !catFilter  || r.category === catFilter;
      const matchStat   = !statFilter || r.status   === statFilter;
      return matchSearch && matchCat && matchStat;
    });
  }, [resources, search, catFilter, statFilter]);

  /* metrics */
  const metrics = useMemo(() => ({
    total:      resources.length,
    available:  resources.filter(r => r.status === 'Available').length,
    inUse:      resources.filter(r => r.status === 'In Use').length,
    lowStock:   resources.filter(r => r.status === 'Low Stock').length,
    unavail:    resources.filter(r => r.status === 'Unavailable').length,
    totalQty:   resources.reduce((a, r) => a + Number(r.quantity), 0),
  }), [resources]);

  /* CRUD */
  const handleSave = async (formData) => {
    setSaving(true);
    try {
      if (formModal.resource) {
        await resourceService.update(formModal.resource.id, formData);
        addToast(`"${formData.title}" updated successfully`, 'success');
      } else {
        await resourceService.create(formData);
        addToast(`"${formData.title}" added to inventory`, 'success');
      }
      await loadResources();
      setFormModal({ open: false, resource: null });
    } catch {
      addToast('Something went wrong. Try again.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await resourceService.delete(deleteModal.resource.id);
      addToast(`"${deleteModal.resource.title}" removed from inventory`, 'success');
      await loadResources();
      setDeleteModal({ open: false, resource: null });
    } catch {
      addToast('Delete failed. Try again.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const clearFilters = () => { setSearch(''); setCatFilter(''); setStatFilter(''); };
  const hasFilters   = search || catFilter || statFilter;

  return (
    <div>
      {/* ── Header ────────────────────────────── */}
      <div ref={headerRef} style={{ marginBottom: 24 }}>
        <div className="section-header">
          <div>
            <p className="text-section-label" style={{ marginBottom: 4 }}>Inventory</p>
            <h2 className="text-h2">Resource Management</h2>
          </div>
          <button className="btn btn-primary" style={{ gap: 8 }}
            onClick={() => setFormModal({ open: true, resource: null })}>
            <Plus size={16} /> Add Resource
          </button>
        </div>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
          Track, manage, and monitor all organizational assets and inventory.
        </p>
      </div>

      {/* ── Low Stock Alert ─────────────────────── */}
      {metrics.lowStock > 0 && !loading && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '12px 16px', marginBottom: 20,
          background: 'rgba(245,158,11,0.08)',
          border: '1px solid rgba(245,158,11,0.3)',
          borderRadius: 12, borderLeft: '3px solid #f59e0b',
        }}>
          <AlertTriangle size={18} color="#f59e0b" style={{ flexShrink: 0 }} />
          <p style={{ fontSize: '0.875rem', color: '#92400e' }}>
            <strong>{metrics.lowStock} resource{metrics.lowStock > 1 ? 's' : ''}</strong> at low stock —
            consider restocking soon.
          </p>
          <button
            className="btn btn-ghost btn-sm"
            style={{ marginLeft: 'auto', color: '#f59e0b', flexShrink: 0 }}
            onClick={() => { setStatFilter('Low Stock'); setShowFilters(true); }}
          >
            View →
          </button>
        </div>
      )}

      {/* ── Metrics Strip ───────────────────────── */}
      <div
        ref={metricsRef}
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 14, marginBottom: 24 }}
      >
        <MetricCard icon={Package}     label="Total Resources" value={metrics.total}     color="#7c3aed" rgb="124,58,237" />
        <MetricCard icon={CheckCircle} label="Available"       value={metrics.available} color="#059669" rgb="16,185,129" />
        <MetricCard icon={Clock}       label="In Use"          value={metrics.inUse}     color="#f97316" rgb="249,115,22"  />
        <MetricCard icon={AlertTriangle} label="Low Stock"     value={metrics.lowStock}  color="#d97706" rgb="245,158,11" />
        <MetricCard icon={XCircle}     label="Total Units"     value={metrics.totalQty}  color="#5b5685" rgb="91,86,133" />
      </div>

      {/* ── Table Card ──────────────────────────── */}
      <div ref={tableRef} className="glass-card" style={{ overflow: 'hidden' }}>

        {/* Toolbar */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--color-border)',
          display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap',
        }}>
          {/* Search */}
          <div style={{ position: 'relative', flex: '1 1 240px', minWidth: 200 }}>
            <Search size={15} style={{
              position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)',
              color: 'var(--color-text-muted)',
            }} />
            <input
              type="text" className="input-field"
              style={{ paddingLeft: 38, paddingTop: 9, paddingBottom: 9 }}
              placeholder="Search by name or category…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button onClick={() => setSearch('')} style={{
                position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)',
                background: 'transparent', border: 'none', cursor: 'pointer',
                color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center',
              }}>
                <X size={13} />
              </button>
            )}
          </div>

          <button
            className={`btn ${showFilters ? 'btn-secondary' : 'btn-ghost'} btn-sm`}
            style={{ gap: 6 }}
            onClick={() => setShowFilters(s => !s)}
          >
            <Filter size={13} /> Filters
            {(catFilter || statFilter) && (
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#7c3aed' }} />
            )}
          </button>

          {hasFilters && (
            <button className="btn btn-ghost btn-sm" style={{ gap: 6, color: '#dc2626' }} onClick={clearFilters}>
              <X size={12} /> Clear
            </button>
          )}

          <button className="btn btn-ghost btn-sm" style={{ gap: 6, marginLeft: 'auto' }}
            onClick={loadResources} disabled={loading}>
            <RefreshCw size={13} style={{ animation: loading ? 'spin 0.8s linear infinite' : 'none' }} />
            Refresh
          </button>

          <span style={{
            fontSize: '0.8125rem', color: 'var(--color-text-muted)',
            padding: '6px 12px',
            background: 'rgba(124,58,237,0.06)',
            borderRadius: 20, border: '1px solid rgba(124,58,237,0.12)',
          }}>
            {filtered.length} / {resources.length}
          </span>
        </div>

        {/* Filter row */}
        {showFilters && (
          <div style={{
            padding: '12px 20px',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap',
            background: 'rgba(124,58,237,0.02)',
          }}>
            <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>Filter by:</span>

            <select className="select-field" style={{ minWidth: 160, paddingTop: 8, paddingBottom: 8 }}
              value={catFilter} onChange={e => setCatFilter(e.target.value)}>
              <option value="">All Categories</option>
              {RESOURCE_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <select className="select-field" style={{ minWidth: 160, paddingTop: 8, paddingBottom: 8 }}
              value={statFilter} onChange={e => setStatFilter(e.target.value)}>
              <option value="">All Statuses</option>
              {RESOURCE_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>

            {/* Category chips */}
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {RESOURCE_CATEGORIES.map(c => (
                <button
                  key={c}
                  onClick={() => setCatFilter(catFilter === c ? '' : c)}
                  style={{
                    padding: '4px 10px', borderRadius: 20, fontSize: '0.75rem',
                    border: '1px solid',
                    borderColor: catFilter === c ? 'rgba(124,58,237,0.4)' : 'var(--color-border)',
                    background: catFilter === c ? 'rgba(124,58,237,0.08)' : 'transparent',
                    color: catFilter === c ? '#7c3aed' : 'var(--color-text-muted)',
                    cursor: 'pointer', transition: 'all 0.15s',
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Table */}
        <ResourceTable
          resources={filtered}
          loading={loading}
          onEdit={r => setFormModal({ open: true, resource: r })}
          onDelete={r => setDeleteModal({ open: true, resource: r })}
        />

        {/* Footer */}
        {!loading && filtered.length > 0 && (
          <div style={{
            padding: '12px 20px', borderTop: '1px solid var(--color-border)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>
              Showing {filtered.length} of {resources.length} resources · Total units: <strong style={{ color: 'var(--color-text-secondary)' }}>{metrics.totalQty}</strong>
            </span>
            <div style={{ display: 'flex', gap: 6 }}>
              <button style={{
                width: 30, height: 30, borderRadius: 6,
                background: 'rgba(124,58,237,0.1)',
                border: '1px solid rgba(124,58,237,0.2)',
                color: '#7c3aed', fontSize: '0.8125rem', fontWeight: 600, cursor: 'pointer',
              }}>1</button>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {formModal.open && (
        <ResourceFormModal
          resource={formModal.resource}
          onSave={handleSave}
          onClose={() => setFormModal({ open: false, resource: null })}
          loading={saving}
        />
      )}

      {deleteModal.open && (
        <ConfirmDeleteModal
          resource={deleteModal.resource}
          onConfirm={handleDelete}
          onCancel={() => setDeleteModal({ open: false, resource: null })}
          loading={deleting}
        />
      )}

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default ResourcesPage;
