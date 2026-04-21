import React, { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { getDB, VulnerabilityReport } from '../services/mockData';
import { Search } from 'lucide-react';

export const ReportList = () => {
  const { user } = useAuth();
  const [reports, setReports] = useState<VulnerabilityReport[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => {
    if (user) {
      const db = getDB();
      const userReports = db.reports.filter(r => r.submitterId === user.id);
      setReports(userReports);
    }
  }, [user]);

  if (!user) return <Navigate to="/login" replace />;

  const filteredReports = reports.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) || r.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity = filterSeverity === 'All' || r.severity === filterSeverity;
    const matchesStatus = filterStatus === 'All' || r.status === filterStatus;
    
    return matchesSearch && matchesSeverity && matchesStatus;
  }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="page-container">
      <div className="flex items-center justify-between" style={{ marginBottom: '2rem' }}>
        <div>
          <h1>내 제보 목록</h1>
          <p>등록하신 취약점 제보의 조치 상태를 확인하세요.</p>
        </div>
        <Link to="/reports/new" className="btn btn-primary">제보 등록</Link>
      </div>

      <div className="card">
        <div className="flex items-center justify-between" style={{ marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div className="flex items-center gap-2" style={{ flex: 1, minWidth: '250px' }}>
            <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
              <div style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}>
                <Search size={18} />
              </div>
              <input
                type="text"
                className="form-input"
                placeholder="ID 또는 제목으로 검색..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={{ width: '100%', paddingLeft: '2.5rem' }}
              />
            </div>
          </div>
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
                  <td style={{ maxWidth: '250px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {report.title}
                  </td>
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
                  <td>
                    <Link to={`/reports/${report.id}`} className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}>
                      상세 보기
                    </Link>
                  </td>
                </tr>
              ))}
              {filteredReports.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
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
