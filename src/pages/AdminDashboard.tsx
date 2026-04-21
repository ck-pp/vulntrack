import React, { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ShieldAlert, AlertTriangle, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { getDB, VulnerabilityReport } from '../services/mockData';

export const AdminDashboard = () => {
  const { user } = useAuth();
  const [reports, setReports] = useState<VulnerabilityReport[]>([]);
  const [filterSeverity, setFilterSeverity] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => {
    if (user && user.role === 'admin') {
      const db = getDB();
      setReports(db.reports);
    }
  }, [user]);

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== 'admin') return <Navigate to="/dashboard" replace />;

  const stats = {
    total: reports.length,
    critical: reports.filter(r => r.severity === 'Critical' && r.status !== 'Resolved' && r.status !== 'Rejected').length,
    high: reports.filter(r => r.severity === 'High' && r.status !== 'Resolved' && r.status !== 'Rejected').length,
    resolved: reports.filter(r => r.status === 'Resolved').length,
  };

  const filteredReports = reports.filter(r => {
    if (filterSeverity !== 'All' && r.severity !== filterSeverity) return false;
    if (filterStatus !== 'All' && r.status !== filterStatus) return false;
    return true;
  }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="page-container">
      <div className="flex items-center justify-between" style={{ marginBottom: '2rem' }}>
        <div>
          <h1>SOC (보안 운영 센터)</h1>
          <p>전체 취약점 현황 및 관리자 대시보드입니다.</p>
        </div>
      </div>

      <div style={styles.statsGrid}>
        <div className="card" style={styles.statCard}>
          <div style={{ ...styles.iconWrapper, backgroundColor: 'var(--accent-subtle)', color: 'var(--primary-color)' }}>
            <ShieldAlert size={24} />
          </div>
          <div style={styles.statInfo}>
            <span style={styles.statLabel}>총 제보 수</span>
            <span style={styles.statValue}>{stats.total}</span>
          </div>
        </div>
        <div className="card" style={{ ...styles.statCard, borderLeft: '4px solid #b91c1c' }}>
          <div style={{ ...styles.iconWrapper, backgroundColor: '#fee2e2', color: '#b91c1c' }}>
            <AlertTriangle size={24} />
          </div>
          <div style={styles.statInfo}>
            <span style={styles.statLabel}>미조치 긴급(Critical)</span>
            <span style={styles.statValue}>{stats.critical}</span>
          </div>
        </div>
        <div className="card" style={{ ...styles.statCard, borderLeft: '4px solid #c2410c' }}>
          <div style={{ ...styles.iconWrapper, backgroundColor: '#ffedd5', color: '#c2410c' }}>
            <AlertCircle size={24} />
          </div>
          <div style={styles.statInfo}>
            <span style={styles.statLabel}>미조치 높음(High)</span>
            <span style={styles.statValue}>{stats.high}</span>
          </div>
        </div>
        <div className="card" style={styles.statCard}>
          <div style={{ ...styles.iconWrapper, backgroundColor: '#d1fae5', color: '#047857' }}>
            <CheckCircle size={24} />
          </div>
          <div style={styles.statInfo}>
            <span style={styles.statLabel}>총 조치 완료</span>
            <span style={styles.statValue}>{stats.resolved}</span>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between" style={{ marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h2>전체 제보 목록</h2>
          <div className="flex items-center gap-4">
            <select 
              className="form-select" 
              value={filterSeverity} 
              onChange={e => setFilterSeverity(e.target.value)}
            >
              <option value="All">모든 심각도</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <select 
              className="form-select" 
              value={filterStatus} 
              onChange={e => setFilterStatus(e.target.value)}
            >
              <option value="All">모든 상태</option>
              <option value="Open">Open</option>
              <option value="Under Review">Under Review</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>
        
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>제목</th>
                <th>대상 시스템</th>
                <th>심각도</th>
                <th>상태</th>
                <th>등록일</th>
                <th>작업</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map(report => (
                <tr key={report.id}>
                  <td>
                    <Link to={`/reports/${report.id}`} style={{ fontWeight: 500 }}>
                      {report.id}
                    </Link>
                  </td>
                  <td style={{ maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {report.title}
                  </td>
                  <td>{report.targetSystem}</td>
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
                  <td style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    {new Date(report.createdAt).toLocaleDateString()}
                  </td>
                  <td>
                    <Link to={`/reports/${report.id}`} className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}>
                      검토하기
                    </Link>
                  </td>
                </tr>
              ))}
              {filteredReports.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                    필터 조건에 맞는 제보가 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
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
  }
};
