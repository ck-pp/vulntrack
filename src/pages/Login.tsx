import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { mockUsers } from '../services/mockData';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, user } = useAuth();
  const navigate = useNavigate();

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    
    try {
      const success = await login(email);
      if (success) {
        navigate('/dashboard');
      } else {
        setError('유효하지 않은 이메일입니다. 데모 계정 중 하나를 사용해 주세요.');
      }
    } catch (err) {
      setError('로그인 중 오류가 발생했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={styles.container}>
      <div className="card" style={styles.loginCard}>
        <div style={styles.header}>
          <div style={styles.logoWrapper}>
            <Shield size={32} color="var(--primary-color)" />
          </div>
          <h2 style={styles.title}>VulnTrack 로그인</h2>
          <p style={styles.subtitle}>포털에 접속하기 위해 자격 증명을 입력하세요</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div className="form-group">
            <label className="form-label" htmlFor="email">이메일 주소</label>
            <input
              id="email"
              type="email"
              className="form-input"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {error && <div style={styles.error}>{error}</div>}

          <button 
            type="submit" 
            className="btn btn-primary w-full" 
            style={styles.submitBtn}
            disabled={isSubmitting}
          >
            {isSubmitting ? '로그인 중...' : '로그인'}
          </button>
        </form>

        <div style={styles.demoSection}>
          <h4 style={styles.demoTitle}>데모 계정</h4>
          <ul style={styles.demoList}>
            {mockUsers.map(u => (
              <li key={u.id} style={styles.demoItem}>
                <button 
                  onClick={() => setEmail(u.email)} 
                  className="btn btn-secondary" 
                  style={styles.demoBtn}
                >
                  <span style={styles.demoRole}>{u.role}</span>
                  <span style={styles.demoEmail}>{u.email}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: 'calc(100vh - 64px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
    backgroundColor: 'var(--bg-main)',
  },
  loginCard: {
    width: '100%',
    maxWidth: '400px',
    padding: '2.5rem 2rem',
  },
  header: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    marginBottom: '2rem',
    textAlign: 'center' as const,
  },
  logoWrapper: {
    width: '56px',
    height: '56px',
    backgroundColor: 'var(--accent-subtle)',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1rem',
  },
  title: {
    fontSize: '1.5rem',
    marginBottom: '0.5rem',
  },
  subtitle: {
    color: 'var(--text-secondary)',
    fontSize: '0.875rem',
    margin: 0,
  },
  form: {
    marginBottom: '2rem',
  },
  submitBtn: {
    marginTop: '1rem',
    padding: '0.75rem',
    fontSize: '1rem',
  },
  error: {
    color: 'var(--danger-color)',
    fontSize: '0.875rem',
    marginBottom: '1rem',
    backgroundColor: '#fee2e2',
    padding: '0.75rem',
    borderRadius: 'var(--border-radius)',
    border: '1px solid #f87171',
  },
  demoSection: {
    borderTop: '1px solid var(--border-color)',
    paddingTop: '1.5rem',
  },
  demoTitle: {
    fontSize: '0.75rem',
    textTransform: 'uppercase' as const,
    color: 'var(--text-secondary)',
    letterSpacing: '0.05em',
    marginBottom: '1rem',
    textAlign: 'center' as const,
  },
  demoList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.5rem',
  },
  demoItem: {},
  demoBtn: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    padding: '0.5rem 1rem',
    fontSize: '0.875rem',
  },
  demoRole: {
    fontWeight: 600,
    textTransform: 'capitalize' as const,
  },
  demoEmail: {
    color: 'var(--text-secondary)',
  }
};
