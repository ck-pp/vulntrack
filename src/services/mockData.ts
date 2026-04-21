// I'll just use a simple string generator instead of uuid to avoid adding more deps

const generateId = () => Math.random().toString(36).substring(2, 9);

export type UserRole = 'user' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export type Severity = 'Low' | 'Medium' | 'High' | 'Critical';
export type ReportStatus = 'Open' | 'Under Review' | 'In Progress' | 'Resolved' | 'Rejected';

export interface HistoryEntry {
  id: string;
  status: ReportStatus;
  timestamp: string;
  comment: string;
  authorId: string;
  authorName: string;
}

export interface VulnerabilityReport {
  id: string;
  title: string;
  targetSystem: string;
  severity: Severity;
  category: string;
  description: string;
  reproductionSteps: string;
  expectedImpact: string;
  status: ReportStatus;
  createdAt: string;
  updatedAt: string;
  submitterId: string;
  history: HistoryEntry[];
}

// Seed Data
export const mockUsers: User[] = [
  { id: 'u1', email: 'user@vulntrack.local', name: '홍길동', role: 'user' },
  { id: 'a1', email: 'admin@vulntrack.local', name: '보안 관리자', role: 'admin' },
];

export const mockReports: VulnerabilityReport[] = [
  {
    id: 'REP-1001',
    title: '로그인 폼 SQL 인젝션 취약점',
    targetSystem: '인증 서비스',
    severity: 'Critical',
    category: 'Injection',
    description: '로그인 폼의 username 파라미터에서 입력값 검증이 이루어지지 않아 SQL 인젝션 공격이 가능합니다.',
    reproductionSteps: '1. /login 페이지로 이동합니다.\n2. username 필드에 `admin\' OR \'1\'=\'1` 을 입력합니다.\n3. 비밀번호는 임의로 입력합니다.\n4. 관리자 계정으로 로그인되는 것을 확인합니다.',
    expectedImpact: '데이터베이스 전체 탈취 및 인증 우회 접근 가능',
    status: 'In Progress',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    submitterId: 'u1',
    history: [
      {
        id: generateId(),
        status: 'Open',
        timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
        comment: '제보가 접수되었습니다.',
        authorId: 'u1',
        authorName: '홍길동'
      },
      {
        id: generateId(),
        status: 'Under Review',
        timestamp: new Date(Date.now() - 86400000 * 1.5).toISOString(),
        comment: '페이로드를 분석 중입니다.',
        authorId: 'a1',
        authorName: '보안 관리자'
      },
      {
        id: generateId(),
        status: 'In Progress',
        timestamp: new Date(Date.now() - 86400000 * 1).toISOString(),
        comment: '취약점 확인 완료. 백엔드 팀에 패치 작업을 요청했습니다.',
        authorId: 'a1',
        authorName: '보안 관리자'
      }
    ]
  },
  {
    id: 'REP-1002',
    title: '사용자 프로필 Stored XSS 취약점',
    targetSystem: '사용자 관리 시스템',
    severity: 'High',
    category: 'Cross-Site Scripting (XSS)',
    description: '사용자 프로필 소개란에서 HTML 태그를 이스케이프하지 않고 렌더링하여 Stored XSS가 발생합니다.',
    reproductionSteps: '1. 프로필 소개란에 `<script>alert(1)</script>` 를 입력하고 저장합니다.\n2. 해당 프로필 페이지를 조회합니다.\n3. 스크립트가 실행되어 알림창이 뜨는 것을 확인합니다.',
    expectedImpact: '해당 프로필을 방문하는 다른 사용자의 세션 탈취 가능성',
    status: 'Resolved',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    submitterId: 'u1',
    history: [
       {
        id: generateId(),
        status: 'Open',
        timestamp: new Date(Date.now() - 86400000 * 5).toISOString(),
        comment: '제보가 접수되었습니다.',
        authorId: 'u1',
        authorName: '홍길동'
      },
      {
        id: generateId(),
        status: 'Resolved',
        timestamp: new Date(Date.now() - 86400000 * 3).toISOString(),
        comment: '출력 시 HTML 엔티티 인코딩을 적용하여 수정 완료했습니다.',
        authorId: 'a1',
        authorName: '보안 관리자'
      }
    ]
  },
  {
    id: 'REP-1003',
    title: '/api/users 엔드포인트 정보 노출',
    targetSystem: 'API 게이트웨이',
    severity: 'Medium',
    category: 'Information Disclosure',
    description: '해당 API 엔드포인트가 비밀번호 해시 및 내부 ID를 포함한 전체 사용자 객체를 반환합니다.',
    reproductionSteps: '1. `GET /api/users` 요청을 전송합니다.\n2. 응답 데이터에 민감한 필드가 포함된 것을 확인합니다.',
    expectedImpact: '오프라인 크래킹이 가능한 비밀번호 해시 노출',
    status: 'Open',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    submitterId: 'u1',
    history: [
       {
        id: generateId(),
        status: 'Open',
        timestamp: new Date().toISOString(),
        comment: '제보가 접수되었습니다.',
        authorId: 'u1',
        authorName: '홍길동'
      }
    ]
  }
];

// Simple local storage mock DB
const DB_KEY = 'vulntrack_db';

export const getDB = (): { users: User[], reports: VulnerabilityReport[] } => {
  const data = localStorage.getItem(DB_KEY);
  if (data) {
    return JSON.parse(data);
  }
  const initialData = { users: mockUsers, reports: mockReports };
  localStorage.setItem(DB_KEY, JSON.stringify(initialData));
  return initialData;
};

export const saveDB = (data: any) => {
  localStorage.setItem(DB_KEY, JSON.stringify(data));
};
