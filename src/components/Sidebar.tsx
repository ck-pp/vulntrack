import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FileText, PlusCircle, ShieldAlert } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const Sidebar = () => {
  const { user } = useAuth();

  const links = [
    {
      to: '/dashboard',
      icon: <LayoutDashboard size={20} />,
      label: '대시보드',
      roles: ['user', 'admin']
    },
    {
      to: '/reports',
      icon: <FileText size={20} />,
      label: '내 제보',
      roles: ['user']
    },
    {
      to: '/reports/new',
      icon: <PlusCircle size={20} />,
      label: '제보 등록',
      roles: ['user']
    },
    {
      to: '/admin/reports',
      icon: <ShieldAlert size={20} />,
      label: '전체 제보',
      roles: ['admin']
    }
  ];

  if (!user) return null;

  const filteredLinks = links.filter(link => link.roles.includes(user.role));

  return (
    <aside style={styles.sidebar}>
      <nav style={styles.nav}>
        {filteredLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            style={({ isActive }) => ({
              ...styles.link,
              ...(isActive ? styles.activeLink : {})
            })}
          >
            {link.icon}
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

const styles = {
  sidebar: {
    width: 'var(--sidebar-width)',
    backgroundColor: 'var(--bg-card)',
    borderRight: '1px solid var(--border-color)',
    padding: '2rem 1rem',
    display: 'flex',
    flexDirection: 'column' as const,
  },
  nav: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '0.5rem',
  },
  link: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.75rem 1rem',
    borderRadius: 'var(--border-radius)',
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    fontWeight: 500,
    transition: 'all 0.2s',
  },
  activeLink: {
    backgroundColor: 'var(--accent-subtle)',
    color: 'var(--primary-color)',
  }
};
