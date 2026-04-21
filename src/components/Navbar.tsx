import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, User as UserIcon, LogOut, Menu } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar" style={styles.navbar}>
      <div className="navbar-brand" style={styles.brand}>
        <Link to="/" style={styles.brandLink}>
          <Shield size={24} color="var(--primary-color)" />
          <span style={styles.brandText}>VulnTrack</span>
        </Link>
      </div>

      <div className="navbar-actions" style={styles.actions}>
        {user ? (
          <div style={styles.userInfo}>
            <span style={styles.userBadge}>
              {user.role === 'admin' ? '관리자' : '사용자'}
            </span>
            <div style={styles.userProfile}>
              <UserIcon size={18} />
              <span>{user.name}</span>
            </div>
            <button onClick={handleLogout} className="btn btn-secondary" style={styles.logoutBtn}>
              <LogOut size={16} />
              <span>로그아웃</span>
            </button>
          </div>
        ) : (
          <Link to="/login" className="btn btn-primary">
            로그인
          </Link>
        )}
      </div>
    </header>
  );
};

const styles = {
  navbar: {
    height: '64px',
    backgroundColor: 'var(--nav-bg)',
    color: 'var(--nav-text)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 2rem',
    boxShadow: 'var(--box-shadow)',
    position: 'sticky' as const,
    top: 0,
    zIndex: 10,
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
  },
  brandLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    textDecoration: 'none',
    color: 'var(--nav-text)',
  },
  brandText: {
    fontSize: '1.25rem',
    fontWeight: 700,
    letterSpacing: '0.5px',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
  },
  userBadge: {
    backgroundColor: 'var(--nav-hover)',
    padding: '0.25rem 0.75rem',
    borderRadius: '9999px',
    fontSize: '0.75rem',
    fontWeight: 600,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
  },
  userProfile: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontWeight: 500,
    fontSize: '0.875rem',
  },
  logoutBtn: {
    padding: '0.5rem 1rem',
    borderColor: 'var(--nav-hover)',
    color: 'var(--nav-text)',
  }
};
