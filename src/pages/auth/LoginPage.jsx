import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../../store/AuthContext';
import { useToast } from '../../store/ToastContext';
import { Eye, EyeOff, Sparkles, ArrowRight } from 'lucide-react';

const LoginPage = () => {
  const { login, isAuthenticated } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: 'admin@nexus.io', password: 'admin123' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      addToast('Welcome back, Alex! 🎉', 'success');
      navigate('/dashboard');
    } catch (err) {
      setError('Invalid email or password. Try admin@nexus.io / admin123');
      addToast('Login failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      background: 'var(--color-surface-base)',
    }}>
      {/* Left — Brand Panel */}
      <div style={{
        flex: 1,
        background: 'linear-gradient(135deg, rgba(124,58,237,0.08) 0%, rgba(249,115,22,0.05) 50%, rgba(244,114,182,0.04) 100%)',
        borderRight: '1px solid var(--color-border)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '48px 64px',
        position: 'relative',
        overflow: 'hidden',
      }}
        className="login-brand-panel"
      >
        {/* Glow effects */}
        <div style={{
          position: 'absolute', top: '20%', left: '30%',
          width: 300, height: 300,
          background: 'radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '20%', right: '20%',
          width: 200, height: 200,
          background: 'radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 48 }}>
            <div style={{
              width: 44, height: 44,
              background: 'linear-gradient(135deg, #7c3aed, #f97316)',
              borderRadius: 12,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(124,58,237,0.3)',
            }}>
              <Sparkles size={24} color="#fff" />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>Nexus</div>
              <div style={{ fontSize: '0.625rem', color: 'var(--color-text-muted)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Admin Platform</div>
            </div>
          </div>

          <p className="text-section-label" style={{ marginBottom: 16 }}>Smart Resource Management</p>
          <h2 className="text-display" style={{ marginBottom: 20, lineHeight: 1.15 }}>
            Control your<br />
            <span className="gradient-text">operations.</span>
          </h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', lineHeight: 1.7, maxWidth: 380 }}>
            A unified platform for managing users, resources, and analytics — all in one premium dashboard.
          </p>

          {/* Feature list */}
          <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { label: 'User Management CRUD', icon: '👥' },
              { label: 'Resource Inventory Tracking', icon: '📦' },
              { label: 'Real-time Analytics', icon: '📊' },
            ].map((f) => (
              <div key={f.label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 32, height: 32,
                  background: 'rgba(124,58,237,0.08)',
                  border: '1px solid rgba(124,58,237,0.12)',
                  borderRadius: 8,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1rem',
                }}>
                  {f.icon}
                </div>
                <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right — Login Form */}
      <div style={{
        width: 480,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '48px 56px',
        flexShrink: 0,
        background: '#fff',
      }}
        className="login-form-panel"
      >
        <div style={{ marginBottom: 36 }}>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.75rem',
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            marginBottom: 8,
          }}>
            Sign in
          </h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
            Use the demo credentials pre-filled below
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Email */}
          <div>
            <label className="input-label" htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              className="input-field"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              placeholder="Enter your email"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="input-label" htmlFor="password">Password</label>
            <div style={{ position: 'relative' }}>
              <input
                id="password"
                type={showPass ? 'text' : 'password'}
                className="input-field"
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                placeholder="Enter your password"
                required
                style={{ paddingRight: 44 }}
              />
              <button
                type="button"
                onClick={() => setShowPass((s) => !s)}
                style={{
                  position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                  background: 'transparent', border: 'none', cursor: 'pointer',
                  color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center',
                }}
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div style={{
              padding: '10px 14px',
              background: 'rgba(239,68,68,0.06)',
              border: '1px solid rgba(239,68,68,0.15)',
              borderRadius: 'var(--radius-md)',
              color: '#dc2626',
              fontSize: '0.8125rem',
            }}>
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={loading}
            style={{ marginTop: 4, width: '100%' }}
          >
            {loading ? (
              <>
                <div style={{
                  width: 16, height: 16,
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderTop: '2px solid #fff',
                  borderRadius: '50%',
                  animation: 'spin 0.8s linear infinite',
                }} />
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                Signing in...
              </>
            ) : (
              <>
                Sign in to Dashboard
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        {/* Demo card */}
        <div style={{
          marginTop: 28,
          padding: '14px 16px',
          background: 'rgba(124,58,237,0.04)',
          border: '1px solid rgba(124,58,237,0.1)',
          borderRadius: 'var(--radius-md)',
        }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: 6, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Demo Credentials
          </p>
          <p style={{ fontSize: '0.8125rem', color: '#7c3aed' }}>Email: admin@nexus.io</p>
          <p style={{ fontSize: '0.8125rem', color: '#7c3aed' }}>Password: admin123</p>
        </div>

        <p style={{
          marginTop: 32,
          fontSize: '0.75rem',
          color: 'var(--color-text-muted)',
          textAlign: 'center',
        }}>
          Nexus Admin Platform — Hackathon Demo Build
        </p>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 768px) {
          .login-brand-panel { display: none !important; }
          .login-form-panel { width: 100% !important; padding: 32px 24px !important; }
        }
      `}</style>
    </div>
  );
};

export default LoginPage;
