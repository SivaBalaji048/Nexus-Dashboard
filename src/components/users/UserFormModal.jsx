import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { X, User, Mail, Shield, Activity } from 'lucide-react';
import { USER_ROLES, USER_STATUSES } from '../../constants/mockData';

const EMPTY_FORM = { name: '', email: '', role: 'Viewer', status: 'Active' };

const UserFormModal = ({ user, onSave, onClose, loading }) => {
  const [form, setForm]     = useState(user ? { name: user.name, email: user.email, role: user.role, status: user.status } : EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const panelRef   = useRef(null);
  const overlayRef = useRef(null);
  const isEdit     = !!user;

  /* entrance */
  useEffect(() => {
    gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.25 });
    gsap.fromTo(panelRef.current,
      { x: 60, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }
    );
  }, []);

  const handleClose = () => {
    gsap.to(panelRef.current, { x: 40, opacity: 0, duration: 0.25, ease: 'power2.in' });
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.25, onComplete: onClose });
  };

  /* validation */
  const validate = () => {
    const e = {};
    if (!form.name.trim())              e.name  = 'Name is required';
    if (!form.email.trim())             e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    onSave(form);
  };

  const field = (id, label, icon, type = 'text', placeholder = '') => {
    const Icon = icon;
    return (
      <div>
        <label className="input-label" htmlFor={id}>{label}</label>
        <div style={{ position: 'relative' }}>
          <div style={{
            position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)',
            color: 'var(--color-text-muted)', pointerEvents: 'none',
          }}>
            <Icon size={15} />
          </div>
          <input
            id={id} type={type}
            className="input-field"
            style={{ paddingLeft: 38, borderColor: errors[id] ? 'rgba(239,68,68,0.5)' : '' }}
            placeholder={placeholder}
            value={form[id]}
            onChange={e => { setForm(f => ({ ...f, [id]: e.target.value })); setErrors(er => ({ ...er, [id]: '' })); }}
          />
        </div>
        {errors[id] && (
          <p style={{ color: '#dc2626', fontSize: '0.75rem', marginTop: 4 }}>{errors[id]}</p>
        )}
      </div>
    );
  };

  return (
    <div ref={overlayRef} className="modal-overlay" style={{ justifyContent: 'flex-end', padding: 0 }} onClick={handleClose}>
      {/* Drawer panel slides from right */}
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
          background: 'rgba(124,58,237,0.03)',
          flexShrink: 0,
        }}>
          <div>
            <h3 className="text-h3">{isEdit ? 'Edit User' : 'Add New User'}</h3>
            <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginTop: 3 }}>
              {isEdit ? 'Update user information below' : 'Fill in the details to create a user'}
            </p>
          </div>
          <button
            className="btn btn-ghost btn-sm"
            style={{ padding: 8, borderRadius: 8 }}
            onClick={handleClose}
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: 20, flex: 1 }}>
          {field('name',  'Full Name',  User,   'text',  'e.g. Alex Morgan')}
          {field('email', 'Email Address', Mail, 'email', 'e.g. alex@nexus.io')}

          {/* Role select */}
          <div>
            <label className="input-label" htmlFor="role">Role</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)', pointerEvents: 'none' }}>
                <Shield size={15} />
              </div>
              <select
                id="role"
                className="select-field"
                style={{ paddingLeft: 38 }}
                value={form.role}
                onChange={e => setForm(f => ({ ...f, role: e.target.value }))}
              >
                {USER_ROLES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
          </div>

          {/* Status select */}
          <div>
            <label className="input-label" htmlFor="status">Status</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)', pointerEvents: 'none' }}>
                <Activity size={15} />
              </div>
              <select
                id="status"
                className="select-field"
                style={{ paddingLeft: 38 }}
                value={form.status}
                onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
              >
                {USER_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          {/* Preview chip */}
          <div style={{
            padding: '14px 16px',
            background: 'rgba(124,58,237,0.04)',
            border: '1px solid rgba(124,58,237,0.1)',
            borderRadius: 10,
          }}>
            <p style={{ fontSize: '0.6875rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
              Preview
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 36, height: 36, borderRadius: '50%',
                background: 'linear-gradient(135deg,#7c3aed,#f97316)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.8125rem', fontWeight: 700, color: '#fff', flexShrink: 0,
              }}>
                {form.name ? form.name.slice(0, 2).toUpperCase() : 'NW'}
              </div>
              <div>
                <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>{form.name || 'New User'}</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{form.email || 'email@domain.com'}</p>
              </div>
            </div>
          </div>

          {/* Spacer */}
          <div style={{ flex: 1 }} />

          {/* Footer actions */}
          <div style={{ display: 'flex', gap: 10, paddingTop: 8, borderTop: '1px solid var(--color-border)' }}>
            <button type="button" className="btn btn-ghost" style={{ flex: 1 }} onClick={handleClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" style={{ flex: 2 }} disabled={loading}>
              {loading ? 'Saving…' : isEdit ? 'Save Changes' : 'Create User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserFormModal;
