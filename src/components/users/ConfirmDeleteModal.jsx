import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { AlertTriangle, X } from 'lucide-react';

const ConfirmDeleteModal = ({ user, onConfirm, onCancel, loading }) => {
  const panelRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.25 });
    gsap.fromTo(panelRef.current,
      { scale: 0.92, opacity: 0, y: 20 },
      { scale: 1, opacity: 1, y: 0, duration: 0.35, ease: 'back.out(1.4)' }
    );
  }, []);

  const handleCancel = () => {
    gsap.to(panelRef.current, { scale: 0.92, opacity: 0, y: 10, duration: 0.2, ease: 'power2.in' });
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.2, onComplete: onCancel });
  };

  return (
    <div ref={overlayRef} className="modal-overlay" onClick={handleCancel}>
      <div
        ref={panelRef}
        className="modal-panel"
        onClick={e => e.stopPropagation()}
        style={{ maxWidth: 420, padding: '32px 28px' }}
      >
        {/* Icon */}
        <div style={{
          width: 52, height: 52, borderRadius: 14,
          background: 'rgba(239,68,68,0.12)',
          border: '1px solid rgba(239,68,68,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 20px',
          boxShadow: '0 0 20px rgba(239,68,68,0.15)',
        }}>
          <AlertTriangle size={24} color="#ef4444" />
        </div>

        <h3 className="text-h3" style={{ textAlign: 'center', marginBottom: 10 }}>
          Delete User
        </h3>
        <p style={{
          color: 'var(--color-text-muted)', fontSize: '0.875rem',
          textAlign: 'center', lineHeight: 1.6, marginBottom: 6,
        }}>
          Are you sure you want to delete
        </p>
        <p style={{
          color: 'var(--color-text-primary)', fontWeight: 600,
          textAlign: 'center', marginBottom: 24,
        }}>
          {user?.name}?
        </p>
        <p style={{
          color: 'var(--color-text-muted)', fontSize: '0.8125rem',
          textAlign: 'center', marginBottom: 28,
          padding: '10px 14px',
          background: 'rgba(239,68,68,0.06)',
          border: '1px solid rgba(239,68,68,0.15)',
          borderRadius: 8,
        }}>
          This action cannot be undone.
        </p>

        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-ghost" style={{ flex: 1 }} onClick={handleCancel} disabled={loading}>
            Cancel
          </button>
          <button
            className="btn btn-danger"
            style={{ flex: 1 }}
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? 'Deleting…' : 'Delete User'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDeleteModal;
