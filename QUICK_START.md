# 빠른 시작 가이드

## 1단계: 로컬에서 실행하기

```bash
# 프로젝트 폴더로 이동
cd "c:\Program Files\coding\260126 cursor"

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

브라우저가 자동으로 열리거나, `http://localhost:5173`으로 접속하세요.

## 2단계: GitHub에 올리기

### Git 초기화 (처음 한 번만)

```bash
git init
git add .
git commit -m "Initial commit"
```

### GitHub 저장소 생성 및 연결

1. https://github.com 접속 → 로그인
2. 우측 상단 `+` 버튼 → `New repository`
3. 저장소 이름 입력 (예: `ai-forum-registration`)
4. **README, .gitignore 추가하지 마세요** (이미 있음)
5. `Create repository` 클릭

### 코드 푸시

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

> `YOUR_USERNAME`과 `YOUR_REPO_NAME`을 실제 값으로 변경하세요.

## 3단계: Netlify에 배포하기

### 방법 1: 웹 UI 사용 (가장 쉬움)

1. **Netlify 접속**: https://www.netlify.com
2. **GitHub로 로그인**
3. **새 사이트 추가**:
   - `Add new site` → `Import an existing project`
   - GitHub 선택 → 방금 만든 저장소 선택
4. **빌드 설정**:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. **Deploy site** 클릭
6. **완료!** 몇 분 후 배포된 URL 확인

### 방법 2: CLI 사용

```bash
# Netlify CLI 설치
npm install -g netlify-cli

# 로그인
netlify login

# 빌드 및 배포
npm run build
netlify deploy --prod
```

## 문제 해결

### `npm install` 실패 시

- Node.js 버전 확인: `node --version` (v18 이상 권장)
- npm 캐시 클리어: `npm cache clean --force`

### 빌드 실패 시

```bash
# 로컬에서 먼저 테스트
npm run build
```

로컬에서 실패하면 Netlify에서도 실패합니다. 에러 메시지를 확인하세요.

### Netlify 배포 실패 시

1. Netlify 대시보드 → `Deploys` 탭에서 로그 확인
2. Node 버전 설정: `Site settings` → `Build & deploy` → `Environment` → Node version: `18`

## 다음 단계

- 상세한 배포 가이드: [DEPLOY.md](./DEPLOY.md)
- 프로젝트 문서: [README.md](./README.md)
