import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, AlertCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { getDB, saveDB, VulnerabilityReport } from '../services/mockData';

export const SubmitReport = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    targetSystem: '',
    severity: 'Medium',
    category: '',
    description: '',
    reproductionSteps: '',
    expectedImpact: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsSubmitting(true);

    // Mock API call
    setTimeout(() => {
      const db = getDB();
      const newId = `REP-${1000 + db.reports.length + 1}`;
      const now = new Date().toISOString();
      
      const newReport: VulnerabilityReport = {
        id: newId,
        ...formData,
        severity: formData.severity as any,
        status: 'Open',
        createdAt: now,
        updatedAt: now,
        submitterId: user.id,
        history: [{
          id: Math.random().toString(36).substring(2),
          status: 'Open',
          timestamp: now,
          comment: 'Report submitted.',
          authorId: user.id,
          authorName: user.name
        }]
      };

      db.reports.push(newReport);
      saveDB(db);
      setIsSubmitting(false);
      navigate(`/reports/${newId}`);
    }, 600);
  };

  return (
    <div className="page-container" style={{ maxWidth: '800px' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1>취약점 제보 등록</h1>
        <p>발견하신 보안 취약점에 대한 상세한 정보를 제공해 주세요.</p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="flex gap-4">
            <div className="form-group" style={{ flex: 2 }}>
              <label className="form-label" htmlFor="title">제보 제목</label>
              <input
                id="title"
                name="title"
                type="text"
                className="form-input"
                required
                value={formData.title}
                onChange={handleChange}
                placeholder="예: 댓글 섹션의 Stored XSS 취약점"
              />
            </div>
            <div className="form-group" style={{ flex: 1 }}>
              <label className="form-label" htmlFor="severity">심각도</label>
              <select
                id="severity"
                name="severity"
                className="form-select"
                value={formData.severity}
                onChange={handleChange}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="form-group" style={{ flex: 1 }}>
              <label className="form-label" htmlFor="targetSystem">대상 시스템/서비스명</label>
              <input
                id="targetSystem"
                name="targetSystem"
                type="text"
                className="form-input"
                required
                value={formData.targetSystem}
                onChange={handleChange}
                placeholder="예: 관리자 대시보드, 결제 API"
              />
            </div>
            <div className="form-group" style={{ flex: 1 }}>
              <label className="form-label" htmlFor="category">취약점 카테고리</label>
              <select
                id="category"
                name="category"
                className="form-select"
                required
                value={formData.category}
                onChange={handleChange}
              >
                <option value="" disabled>카테고리 선택</option>
                <option value="Injection">Injection</option>
                <option value="Broken Authentication">Broken Authentication</option>
                <option value="Sensitive Data Exposure">Sensitive Data Exposure</option>
                <option value="Cross-Site Scripting (XSS)">Cross-Site Scripting (XSS)</option>
                <option value="Broken Access Control">Broken Access Control</option>
                <option value="Security Misconfiguration">Security Misconfiguration</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <hr style={{ margin: '2rem 0', borderColor: 'var(--border-color)', borderStyle: 'solid' }} />

          <div className="form-group">
            <label className="form-label" htmlFor="description">상세 설명</label>
            <textarea
              id="description"
              name="description"
              className="form-textarea"
              style={{ minHeight: '120px' }}
              required
              value={formData.description}
              onChange={handleChange}
              placeholder="취약점에 대한 명확하고 상세한 설명을 입력해 주세요..."
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reproductionSteps">재현 방법</label>
            <textarea
              id="reproductionSteps"
              name="reproductionSteps"
              className="form-textarea"
              style={{ minHeight: '120px' }}
              required
              value={formData.reproductionSteps}
              onChange={handleChange}
              placeholder="1. 특정 페이지로 이동합니다.&#10;2. 다음 페이로드를 입력합니다...&#10;3. 취약점이 트리거되는 것을 확인합니다."
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="expectedImpact">예상 영향</label>
            <textarea
              id="expectedImpact"
              name="expectedImpact"
              className="form-textarea"
              style={{ minHeight: '80px' }}
              required
              value={formData.expectedImpact}
              onChange={handleChange}
              placeholder="이 취약점을 악용할 경우 발생할 수 있는 피해를 작성해 주세요."
            />
          </div>

          <div className="flex items-center gap-2" style={{ padding: '1rem', backgroundColor: 'var(--accent-subtle)', borderRadius: 'var(--border-radius)', marginBottom: '2rem' }}>
            <AlertCircle size={20} color="var(--primary-color)" />
            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              제보를 제출하기 전에 민감한 개인정보(PII)가 포함되어 있는지 반드시 확인하고 제거해 주세요.
            </span>
          </div>

          <div className="flex justify-between items-center">
            <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>
              취소
            </button>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? '제출 중...' : (
                <>
                  <Send size={18} />
                  제출하기
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
