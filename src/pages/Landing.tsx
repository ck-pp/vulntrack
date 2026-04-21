import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ShieldCheck, Lock, Activity, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const Landing = () => {
  const { user } = useAuth();

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div style={styles.container}>
      <main style={styles.hero}>
        <div style={styles.heroContent}>
          <div style={styles.badge}>
            <ShieldCheck size={16} />
            <span>안전한 엔터프라이즈 취약점 관리</span>
          </div>
          <h1 style={styles.title}>
            취약점 제보부터 추적, 그리고 <br />
            <span style={{ color: 'var(--primary-color)' }}>보안 조치까지 완벽하게</span>
          </h1>
          <p style={styles.subtitle}>
            VulnTrack은 효율적인 취약점 관리를 위한 최신 솔루션입니다.<br />
            취약점 제보부터 조치까지 실시간으로 추적하여 시스템을 안전하게 보호하세요.
          </p>
          <div style={styles.actions}>
            <Link to="/login" className="btn btn-primary" style={{ padding: '0.875rem 1.5rem', fontSize: '1rem' }}>
              시작하기 <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        <div style={styles.features}>
          <div className="card" style={styles.featureCard}>
            <div style={styles.iconWrapper}><Lock size={24} color="var(--primary-color)" /></div>
            <h3>안전한 취약점 제보</h3>
            <p>보안 페이로드와 정확한 재현 방법을 포함하여 상세한 취약점 제보를 등록하세요.</p>
          </div>
          <div className="card" style={styles.featureCard}>
            <div style={styles.iconWrapper}><Activity size={24} color="var(--primary-color)" /></div>
            <h3>실시간 상태 추적</h3>
            <p>등록한 제보의 조치 상태를 실시간 타임라인 업데이트를 통해 모니터링하세요.</p>
          </div>
          <div className="card" style={styles.featureCard}>
            <div style={styles.iconWrapper}><ShieldCheck size={24} color="var(--primary-color)" /></div>
            <h3>관리자 대시보드</h3>
            <p>보안 관리자가 제보를 검토하고, 분류하며 조치 이력을 관리할 수 있는 전용 대시보드입니다.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

const styles = {
  container: {
    minHeight: 'calc(100vh - 64px)',
    display: 'flex',
    flexDirection: 'column' as const,
    backgroundColor: 'var(--bg-main)',
  },
  hero: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4rem 2rem',
    textAlign: 'center' as const,
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%',
  },
  heroContent: {
    maxWidth: '800px',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    gap: '1.5rem',
    marginBottom: '4rem',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.5rem 1rem',
    backgroundColor: 'var(--accent-subtle)',
    color: 'var(--primary-color)',
    borderRadius: '9999px',
    fontWeight: 600,
    fontSize: '0.875rem',
  },
  title: {
    fontSize: '3.75rem',
    fontWeight: 700,
    lineHeight: 1.35,
    letterSpacing: '-0.03em',
    color: 'var(--text-primary)',
    wordBreak: 'keep-all' as const,
  },
  subtitle: {
    fontSize: '1.25rem',
    color: 'var(--text-secondary)',
    maxWidth: '800px',
    lineHeight: 1.6,
    wordBreak: 'keep-all' as const,
  },
  actions: {
    marginTop: '1rem',
  },
  features: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
    width: '100%',
    marginTop: '2rem',
  },
  featureCard: {
    textAlign: 'left' as const,
    padding: '2rem',
  },
  iconWrapper: {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    backgroundColor: 'var(--accent-subtle)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1.5rem',
  }
};
