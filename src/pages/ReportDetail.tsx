import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, MessageSquare, Shield, Activity } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { getDB, saveDB, VulnerabilityReport, ReportStatus } from '../services/mockData';

export const ReportDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [report, setReport] = useState<VulnerabilityReport | null>(null);
  
  // Admin form state
  const [newStatus, setNewStatus] = useState<ReportStatus>('Open');
  const [comment, setComment] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (id) {
      const db = getDB();
      const foundReport = db.reports.find(r => r.id === id);
      if (foundReport) {
        setReport(foundReport);
        setNewStatus(foundReport.status);
      }
    }
  }, [id]);

  if (!report || !user) {
    return <div className="page-container"><p>로딩 중...</p></div>;
  }

  // Security check: only admin or the submitter can view
  if (user.role !== 'admin' && report.submitterId !== user.id) {
    return (
      <div className="page-container">
        <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <h2>접근 거부됨</h2>
          <p>이 제보를 열람할 권한이 없습니다.</p>
          <Link to="/dashboard" className="btn btn-primary" style={{ marginTop: '1rem' }}>홈으로 이동</Link>
        </div>
      </div>
    );
  }

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || user.role !== 'admin') return;
    setIsUpdating(true);

    setTimeout(() => {
      const db = getDB();
      const reportIndex = db.reports.findIndex(r => r.id === id);
      if (reportIndex > -1) {
        const updatedReport = { ...db.reports[reportIndex] };
        updatedReport.status = newStatus;
        updatedReport.updatedAt = new Date().toISOString();
        
        updatedReport.history.push({
          id: Math.random().toString(36).substring(2),
          status: newStatus,
          timestamp: new Date().toISOString(),
          comment: comment || `Status updated to ${newStatus}`,
          authorId: user.id,
          authorName: user.name
        });

        db.reports[reportIndex] = updatedReport;
        saveDB(db);
        setReport(updatedReport);
        setComment('');
      }
      setIsUpdating(false);
    }, 500);
  };

  return (
    <div className="page-container" style={{ maxWidth: '1000px' }}>
      <button 
        className="btn" 
        style={{ padding: 0, color: 'var(--text-secondary)', marginBottom: '1.5rem' }}
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={16} /> 목록으로 돌아가기
      </button>

      <div className="flex justify-between items-center" style={{ marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div className="flex items-center gap-3" style={{ marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{report.id}</span>
            <span className={`badge badge-status-${report.status.toLowerCase().replace(' ', '-')}`}>
              {report.status}
            </span>
            <span className={`badge badge-${report.severity.toLowerCase()}`}>
              심각도: {report.severity}
            </span>
          </div>
          <h1 style={{ margin: 0 }}>{report.title}</h1>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            등록일: {new Date(report.createdAt).toLocaleDateString()}
          </p>
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            최종 수정일: {new Date(report.updatedAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div style={styles.grid}>
        <div style={styles.mainColumn}>
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <h3 className="flex items-center gap-2" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
              <Shield size={18} color="var(--primary-color)" /> 개요
            </h3>
            <div style={styles.infoGrid}>
              <div>
                <span style={styles.label}>대상 시스템</span>
                <span style={styles.value}>{report.targetSystem}</span>
              </div>
              <div>
                <span style={styles.label}>카테고리</span>
                <span style={styles.value}>{report.category}</span>
              </div>
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <span style={styles.label}>상세 설명</span>
              <div style={styles.markdownBox}>{report.description}</div>
            </div>
          </div>

          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <h3 className="flex items-center gap-2" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
              <Activity size={18} color="var(--warning-color)" /> 기술적 세부 정보
            </h3>
            <div style={{ marginBottom: '1.5rem' }}>
              <span style={styles.label}>재현 방법</span>
              <div style={styles.markdownBox} dangerouslySetInnerHTML={{ __html: report.reproductionSteps.replace(/\n/g, '<br />') }} />
            </div>
            <div>
              <span style={styles.label}>예상 영향</span>
              <div style={styles.markdownBox}>{report.expectedImpact}</div>
            </div>
          </div>
        </div>

        <div style={styles.sideColumn}>
          {user.role === 'admin' && (
            <div className="card" style={{ marginBottom: '1.5rem', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-color)' }}>
              <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem' }}>관리자 검토</h3>
              <form onSubmit={handleUpdate}>
                <div className="form-group">
                  <label className="form-label" htmlFor="status">상태 변경</label>
                  <select
                    id="status"
                    className="form-select"
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as ReportStatus)}
                  >
                    <option value="Open">Open</option>
                    <option value="Under Review">Under Review</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="comment">관리자 코멘트 (선택사항)</label>
                  <textarea
                    id="comment"
                    className="form-textarea"
                    placeholder="조치 내용이나 피드백을 작성해 주세요..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    style={{ minHeight: '80px' }}
                  />
                </div>
                <button type="submit" className="btn btn-primary w-full" disabled={isUpdating}>
                  {isUpdating ? '업데이트 중...' : '상태 업데이트'}
                </button>
              </form>
            </div>
          )}

          <div className="card">
            <h3 className="flex items-center gap-2" style={{ marginBottom: '1.5rem' }}>
              <Clock size={18} /> 타임라인
            </h3>
            <div style={styles.timeline}>
              {report.history.slice().reverse().map((entry, index) => (
                <div key={entry.id} style={styles.timelineItem}>
                  <div style={styles.timelineDot}></div>
                  {index !== report.history.length - 1 && <div style={styles.timelineLine}></div>}
                  <div style={styles.timelineContent}>
                    <div className="flex justify-between items-start" style={{ marginBottom: '0.25rem' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>
                        상태 변경: <span className={`badge badge-status-${entry.status.toLowerCase().replace(' ', '-')}`} style={{ marginLeft: '0.25rem' }}>{entry.status}</span>
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        {new Date(entry.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                      작업자: {entry.authorName}
                    </div>
                    {entry.comment && (
                      <div style={styles.timelineComment}>
                        <MessageSquare size={14} style={{ minWidth: '14px', marginTop: '2px' }} />
                        <span style={{ fontSize: '0.875rem' }}>{entry.comment}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 350px',
    gap: '1.5rem',
    alignItems: 'start',
  },
  mainColumn: {
    display: 'flex',
    flexDirection: 'column' as const,
  },
  sideColumn: {
    display: 'flex',
    flexDirection: 'column' as const,
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1.5rem',
  },
  label: {
    display: 'block',
    fontSize: '0.75rem',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
    color: 'var(--text-secondary)',
    fontWeight: 600,
    marginBottom: '0.5rem',
  },
  value: {
    fontSize: '0.9375rem',
    color: 'var(--text-primary)',
    fontWeight: 500,
  },
  markdownBox: {
    backgroundColor: 'var(--bg-main)',
    padding: '1rem',
    borderRadius: 'var(--border-radius)',
    border: '1px solid var(--border-color)',
    fontSize: '0.875rem',
    lineHeight: 1.6,
    whiteSpace: 'pre-wrap' as const,
    fontFamily: 'monospace',
    color: 'var(--text-primary)',
  },
  timeline: {
    display: 'flex',
    flexDirection: 'column' as const,
  },
  timelineItem: {
    position: 'relative' as const,
    paddingLeft: '2rem',
    paddingBottom: '1.5rem',
  },
  timelineDot: {
    position: 'absolute' as const,
    left: '0.25rem',
    top: '0.25rem',
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    backgroundColor: 'var(--primary-color)',
    border: '2px solid white',
    boxShadow: '0 0 0 1px var(--border-color)',
    zIndex: 2,
  },
  timelineLine: {
    position: 'absolute' as const,
    left: '0.5rem',
    top: '0.75rem',
    bottom: '-0.5rem',
    width: '2px',
    backgroundColor: 'var(--border-color)',
    zIndex: 1,
  },
  timelineContent: {},
  timelineComment: {
    display: 'flex',
    gap: '0.5rem',
    backgroundColor: 'var(--bg-main)',
    padding: '0.75rem',
    borderRadius: 'var(--border-radius)',
    marginTop: '0.5rem',
    borderLeft: '2px solid var(--primary-color)',
  }
};
