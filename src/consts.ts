// 사이트 전역 설정값 (여러 페이지에서 공통으로 사용)

export const SITE_NAME = 'Burny Tools'; // 원하는 이름으로 자유롭게 변경 가능
export const SITE_DESCRIPTION =
  '웹 퍼블리셔의 실무 가이드와 클로드 사용법 모음';

// 문의용 실제 이메일 (애드센스 심사 시 연락 가능한 주소가 있어야 함)
export const CONTACT_EMAIL = 'shskse5@gmail.com';

// 검색엔진 노출 스위치.
// false = 모든 페이지에 noindex → 검색에 안 잡힘 (완성 전까지 유지)
// 콘텐츠 충분해지면 true 로 바꾸고 푸시
export const SITE_LIVE = true;

// 검색엔진 소유확인용 메타 태그 값 (각 콘솔에서 'HTML 태그' 방식으로 발급받아 입력)
export const VERIFICATION = {
  naver: '261f9f84ec2f15dc260db12079fca98272f6a0a4', // 네이버 서치어드바이저
};

// 상단 네비게이션. 핵심 두 곳만 둔다 (홈은 사이트 이름 로고로 간다).
// 소개·문의·개인정보처리방침은 푸터 사이트맵에서 간다.
export interface NavLink {
  href: string;
  label: string;
}

export const NAV_LINKS: NavLink[] = [
  { href: '/blog/', label: '블로그' },
  { href: '/claude/', label: '클로드' },
];

// 도구·글 공통 카테고리 (목록 페이지에서 섹션 구분에 사용)
export const CATEGORIES = {
  practice: '실무자의 팁',
  css: 'CSS',
  color: '색상',
  image: '이미지',
  markup: '마크업',
  productivity: '생산성',
} as const;

export type CategoryKey = keyof typeof CATEGORIES;

// 클로드 섹션의 소분류. 이 키를 쓴 글은 /blog/가 아니라 /claude/ 아래에 실린다
// (클로드 코워크, 아티팩트 등은 여기에 키를 추가한다)
export const CLAUDE_CATEGORIES = {
  'claude-code': '클로드 코드',
  'claude-tips': '클로드 꿀팁', // 질문 하나에 답하는 단발 글 (시리즈 아님)
  'claude-builds': '클로드로 만들기', // 클로드로 직접 만든 것의 경험담
} as const;

// 글 스키마 검증과 배지 표시에 쓰는 전체 카테고리
export const ALL_CATEGORIES = { ...CATEGORIES, ...CLAUDE_CATEGORIES };
