import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { X, Tag, Layers, Hash, Activity } from 'lucide-react';
import { RESOURCE_CATEGORIES, RESOURCE_STATUSES } from '../../constants/mockData';

const EMPTY_FORM = { title: '', category: 'Hardware', quantity: 1, status: 'Available' };

/* category icon map */
const CAT_ICONS = {
  Hardware:  '💻',
  Software:  '📦',
  Facility:  '🏢',
  Furniture: '🪑',
  Other:     '📋',
};

const ResourceFormModal = ({ resource, onSave, onClose, loading }) => {
  const [form, setForm]     = useState(resource
    ? { title: resource.title, category: resource.category, quantity: resource.quantity, status: resource.status }
    : EMPTY_FORM
  );
  const [errors, setErrors] = useState({});
  const panelRef   = useRef(null);
  const overlayRef = useRef(null);
  const isEdit     = !!resource;

  useEffect(() => {
    gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.25 });
    gsap.fromTo(panelRef.current,
      { x: 60, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }
    );
  }, []);

  const handleClose = () => {
    gsap.to(panelRef.current,  { x: 40, opacity: 0, duration: 0.25, ease: 'power2.in' });
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.25, onComplete: onClose });
  };

  const validate = () => {
    const e = {};
    if (!form.title.trim())         e.title    = 'Title is required';
    if (!form.quantity || form.quantity < 0) e.quantity = 'Quantity must be 0 or more';
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    onSave({ ...form, quantity: Number(form.quantity) });
  };

  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }));
    setErrors(er => ({ ...er, [key]: '' }));
  };

  return (
    <div ref={overlayRef} className="modal-overlay" style={{ justifyContent: 'flex-end', padding: 0 }} onClick={handleClose}>
      <div
        ref={panelRef}
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: 460,
          background: '#fff',
          borderLeft: '1px solid var(--color-border-bright)',
          height: '100%',
          display: 'flex', flexDirection: 'column',
          boxShadow: '-20px 0 60px rgba(0,0,0,0.08)',
          overflowY: 'auto',
        }}
      >
        {/* Header */}
        <div style={{
          padding: '24px 28px', borderBottom: '1px solid var(--color-border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'rgba(6,182,212,0.04)',
          flexShrink: 0,
        }}>
          <div>
            <h3 className="text-h3">{isEdit ? 'Edit Resource' : 'Add New Resource'}</h3>
            <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginTop: 3 }}>
              {isEdit ? 'Update resource details below' : 'Fill in the details to add a resource'}
            </p>
          </div>
          <button className="btn btn-ghost btn-sm" style={{ padding: 8, borderRadius: 8 }} onClick={handleClose}>
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: 20, flex: 1 }}>

          {/* Title */}
          <div>
            <label className="input-label" htmlFor="res-title">Resource Title</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)', pointerEvents: 'none' }}>
                <Tag size={15} />
              </div>
              <input
                id="res-title" type="text"
                className="input-field"
                style={{ paddingLeft: 38, borderColor: errors.title ? 'rgba(239,68,68,0.5)' : '' }}
                placeholder="e.g. MacBook Pro M3"
                value={form.title}
                onChange={e => set('title', e.target.value)}
              />
            </div>
            {errors.title && <p style={{ color: '#dc2626', fontSize: '0.75rem', marginTop: 4 }}>{errors.title}</p>}
          </div>

          {/* Category */}
          <div>
            <label className="input-label" htmlFor="res-cat">Category</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)', pointerEvents: 'none' }}>
                <Layers size={15} />
              </div>
              <select id="res-cat" className="select-field" style={{ paddingLeft: 38 }}
                value={form.category} onChange={e => set('category', e.target.value)}>
                {RESOURCE_CATEGORIES.map(c => <option key={c} value={c}>{CAT_ICONS[c]} {c}</option>)}
              </select>
            </div>
          </div>

          {/* Quantity */}
          <div>
            <label className="input-label" htmlFor="res-qty">Quantity</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)', pointerEvents: 'none' }}>
                <Hash size={15} />
              </div>
              <input
                id="res-qty" type="number" min="0"
                className="input-field"
                style={{ paddingLeft: 38, borderColor: errors.quantity ? 'rgba(239,68,68,0.5)' : '' }}
                placeholder="0"
                value={form.quantity}
                onChange={e => set('quantity', e.target.value)}
              />
            </div>
            {errors.quantity && <p style={{ color: '#dc2626', fontSize: '0.75rem', marginTop: 4 }}>{errors.quantity}</p>}
            {/* low stock hint */}
            {Number(form.quantity) <= 3 && Number(form.quantity) >= 0 && (
              <p style={{ color: '#fbbf24', fontSize: '0.75rem', marginTop: 4 }}>
                ⚠ Low quantity — consider restocking
              </p>
            )}
          </div>

          {/* Status */}
          <div>
            <label className="input-label" htmlFor="res-status">Status</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)', pointerEvents: 'none' }}>
                <Activity size={15} />
              </div>
              <select id="res-status" className="select-field" style={{ paddingLeft: 38 }}
                value={form.status} onChange={e => set('status', e.target.value)}>
                {RESOURCE_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          {/* Preview */}
          <div style={{
            padding: '14px 16px',
            background: 'rgba(6,182,212,0.05)',
            border: '1px solid rgba(6,182,212,0.15)',
            borderRadius: 10,
          }}>
            <p style={{ fontSize: '0.6875rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
              Preview
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                background: 'linear-gradient(135deg,#7c3aed,#f97316)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1rem',
              }}>
                {CAT_ICONS[form.category] || '📋'}
              </div>
              <div>
                <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>{form.title || 'Resource Name'}</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                  {form.category} · Qty: {form.quantity} · {form.status}
                </p>
              </div>
            </div>
          </div>

          <div style={{ flex: 1 }} />

          {/* Footer */}
          <div style={{ display: 'flex', gap: 10, paddingTop: 8, borderTop: '1px solid var(--color-border)' }}>
            <button type="button" className="btn btn-ghost" style={{ flex: 1 }} onClick={handleClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" style={{ flex: 2 }} disabled={loading}>
              {loading ? 'Saving…' : isEdit ? 'Save Changes' : 'Add Resource'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResourceFormModal;
