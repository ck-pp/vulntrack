import React, { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { FileText, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { getDB, VulnerabilityReport } from '../services/mockData';

export const UserDashboard = () => {
  const { user } = useAuth();
  const [reports, setReports] = useState<VulnerabilityReport[]>([]);

  useEffect(() => {
    if (user) {
      const db = getDB();
      const userReports = db.reports.filter(r => r.submitterId === user.id);
      setReports(userReports);
    }
  }, [user]);

  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'admin') return <Navigate to="/admin/reports" replace />;

  const stats = {
    total: reports.length,
    inReview: reports.filter(r => r.status === 'Under Review' || r.status === 'Open').length,
    resolved: reports.filter(r => r.status === 'Resolved').length,
    rejected: reports.filter(r => r.status === 'Rejected').length,
  };

  const recentReports = [...reports].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <div className="page-container">
      <div className="flex items-center justify-between" style={{ marginBottom: '2rem' }}>
        <div>
          <h1>환영합니다, {user.name}님</h1>
          <p>등록하신 취약점 제보 요약 현황입니다.</p>
        </div>
        <Link to="/reports/new" className="btn btn-primary">제보 등록</Link>
      </div>

      <div style={styles.statsGrid}>
        <div className="card" style={styles.statCard}>
          <div style={{ ...styles.iconWrapper, backgroundColor: 'var(--accent-subtle)', color: 'var(--primary-color)' }}>
            <FileText size={24} />
          </div>
          <div style={styles.statInfo}>
            <span style={styles.statLabel}>총 제보 수</span>
            <span style={styles.statValue}>{stats.total}</span>
          </div>
        </div>
        <div className="card" style={styles.statCard}>
          <div style={{ ...styles.iconWrapper, backgroundColor: '#fef3c7', color: '#b45309' }}>
            <AlertCircle size={24} />
          </div>
          <div style={styles.statInfo}>
            <span style={styles.statLabel}>검토 중</span>
            <span style={styles.statValue}>{stats.inReview}</span>
          </div>
        </div>
        <div className="card" style={styles.statCard}>
          <div style={{ ...styles.iconWrapper, backgroundColor: '#d1fae5', color: '#047857' }}>
            <CheckCircle size={24} />
          </div>
          <div style={styles.statInfo}>
            <span style={styles.statLabel}>조치 완료</span>
            <span style={styles.statValue}>{stats.resolved}</span>
          </div>
        </div>
        <div className="card" style={styles.statCard}>
          <div style={{ ...styles.iconWrapper, backgroundColor: '#f1f5f9', color: '#475569' }}>
            <XCircle size={24} />
          </div>
          <div style={styles.statInfo}>
            <span style={styles.statLabel}>반려됨</span>
            <span style={styles.statValue}>{stats.rejected}</span>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between" style={{ marginBottom: '1.5rem' }}>
          <h2>최근 제보 목록</h2>
          <Link to="/reports" className="btn btn-secondary" style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}>전체 보기</Link>
        </div>
        
        {recentReports.length > 0 ? (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>제목</th>
                  <th>심각도</th>
                  <th>상태</th>
                  <th>등록일</th>
                </tr>
              </thead>
              <tbody>
                {recentReports.map(report => (
                  <tr key={report.id}>
                    <td>
                      <Link to={`/reports/${report.id}`} style={{ fontWeight: 500 }}>
                        {report.id}
                      </Link>
                    </td>
                    <td>{report.title}</td>
                    <td>
                      <span className={`badge badge-${report.severity.toLowerCase()}`}>
                        {report.severity}
                      </span>
                    </td>
                    <td>
                      <span className={`badge badge-status-${report.status.toLowerCase().replace(' ', '-')}`}>
                        {report.status}
                      </span>
                    </td>
                    <td style={{ color: 'var(--text-secondary)' }}>
                      {new Date(report.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={styles.emptyState}>
            <FileText size={48} color="var(--border-color)" style={{ marginBottom: '1rem' }} />
            <h3>등록된 제보가 없습니다</h3>
            <p>아직 취약점 제보를 등록하지 않으셨습니다.</p>
            <Link to="/reports/new" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              첫 번째 제보 등록하기
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem',
  },
  statCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    padding: '1.5rem',
  },
  iconWrapper: {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statInfo: {
    display: 'flex',
    flexDirection: 'column' as const,
  },
  statLabel: {
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
    fontWeight: 500,
    marginBottom: '0.25rem',
  },
  statValue: {
    fontSize: '1.875rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
    lineHeight: 1,
  },
  emptyState: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4rem 2rem',
    textAlign: 'center' as const,
    color: 'var(--text-secondary)',
  }
};
