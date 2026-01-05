# AI 교육 혁신 포럼 신청 시스템

React + TypeScript + Vite 기반의 AI 교육 혁신 포럼 참가 신청 폼 애플리케이션입니다.

## 주요 기능

- ✅ 실시간 폼 유효성 검사 (이메일, 필수 필드, 연락처)
- ✅ 성공 모달 팝업
- ✅ 참가자 목록 실시간 표시 (최근 5명)
- ✅ localStorage를 통한 데이터 영구 저장
- ✅ 접근성 지원 (ARIA 속성, 키보드 네비게이션)
- ✅ 다크 모드 지원
- ✅ 반응형 디자인

## 기술 스택

- **React 18** - 함수형 컴포넌트 및 Hooks
- **TypeScript** - 타입 안정성
- **Vite** - 빠른 개발 환경
- **Tailwind CSS** - 유틸리티 기반 스타일링

## 빠른 시작

### 로컬에서 실행하기

```bash
# 1. 의존성 설치
npm install

# 2. 개발 서버 실행
npm run dev
```

브라우저에서 `http://localhost:5173` (또는 표시된 포트)로 접속하세요.

### 배포하기

**GitHub + Netlify 배포 가이드**: [DEPLOY.md](./DEPLOY.md) 파일을 참고하세요.

간단 요약:
1. GitHub에 저장소 생성 및 코드 푸시
2. Netlify에서 GitHub 저장소 연동
3. 빌드 설정: `npm run build`, 출력 디렉토리: `dist`
4. 자동 배포 완료! 🚀

## 프로젝트 구조

```
├── src/
│   ├── components/
│   │   ├── RegistrationForm.tsx  # 메인 폼 컴포넌트
│   │   ├── SuccessModal.tsx      # 성공 모달 컴포넌트
│   │   └── ParticipantList.tsx   # 참가자 목록 컴포넌트
│   ├── types.ts                  # TypeScript 타입 정의
│   ├── App.tsx                   # 메인 앱 컴포넌트
│   ├── main.tsx                  # 진입점
│   └── index.css                 # 전역 스타일
├── index.html                    # HTML 템플릿
├── package.json
├── vite.config.ts
├── tsconfig.json
└── tailwind.config.js
```

## 주요 기능 설명

### 폼 유효성 검사

- **이메일**: 정규식 검사 (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`)
- **필수 필드**: 성함, 이메일 필수 입력
- **연락처**: 숫자와 하이픈만 허용, 10~13자리

### 상태 관리

- `formData`: 폼 입력 데이터
- `participants`: 신청자 목록
- `errors`: 유효성 검사 오류 메시지
- `isSubmitting`: 제출 중 상태
- `showSuccessModal`: 성공 모달 표시 여부

### 데이터 저장

- 참가자 목록은 `localStorage`에 자동 저장됩니다
- 페이지 새로고침 후에도 데이터가 유지됩니다

## 라이선스

MIT
