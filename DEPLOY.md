# 배포 가이드

이 문서는 AI 교육 혁신 포럼 신청 시스템을 로컬에서 실행하고 Netlify에 배포하는 방법을 안내합니다.

## 1. 로컬에서 실행하기

### 1.1 의존성 설치

터미널에서 프로젝트 루트 디렉토리로 이동한 후 다음 명령어를 실행하세요:

```bash
npm install
```

### 1.2 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173` (또는 표시된 포트)로 접속하면 애플리케이션을 확인할 수 있습니다.

### 1.3 빌드 테스트

배포 전에 빌드가 정상적으로 작동하는지 확인하세요:

```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다. 로컬에서 미리보기:

```bash
npm run preview
```

## 2. GitHub에 업로드하기

### 2.1 Git 저장소 초기화 (아직 안 했다면)

```bash
git init
```

### 2.2 .gitignore 확인

`.gitignore` 파일이 이미 생성되어 있어 `node_modules`, `dist` 등은 자동으로 제외됩니다.

### 2.3 파일 추가 및 커밋

```bash
git add .
git commit -m "Initial commit: AI 교육 혁신 포럼 신청 시스템"
```

### 2.4 GitHub에 새 저장소 생성

1. GitHub에 로그인
2. 우측 상단의 `+` 버튼 클릭 → `New repository`
3. 저장소 이름 입력 (예: `ai-forum-registration`)
4. Public 또는 Private 선택
5. **README, .gitignore, license는 추가하지 마세요** (이미 있음)
6. `Create repository` 클릭

### 2.5 원격 저장소 연결 및 푸시

GitHub에서 제공하는 명령어를 사용하거나:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

> **참고**: `YOUR_USERNAME`과 `YOUR_REPO_NAME`을 실제 값으로 변경하세요.

## 3. Netlify에 배포하기

### 방법 1: GitHub 연동 (권장)

1. **Netlify 가입/로그인**
   - https://www.netlify.com 접속
   - GitHub 계정으로 로그인 (권장)

2. **새 사이트 추가**
   - 대시보드에서 `Add new site` → `Import an existing project` 클릭
   - `GitHub` 선택 후 저장소 선택

3. **빌드 설정**
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: `18` 또는 `20` (선택사항)

4. **배포**
   - `Deploy site` 버튼 클릭
   - 몇 분 후 배포 완료!

5. **사이트 URL 확인**
   - 배포 완료 후 자동 생성된 URL 확인 (예: `https://random-name-123.netlify.app`)
   - `Site settings` → `Change site name`에서 커스텀 도메인 설정 가능

### 방법 2: Netlify CLI 사용

1. **Netlify CLI 설치**

```bash
npm install -g netlify-cli
```

2. **로그인**

```bash
netlify login
```

3. **배포**

```bash
# 빌드
npm run build

# 배포
netlify deploy --prod
```

## 4. 환경 변수 설정 (필요한 경우)

만약 API 키나 다른 환경 변수가 필요하다면:

1. Netlify 대시보드 → `Site settings` → `Environment variables`
2. 변수 추가 (예: `VITE_API_URL`, `VITE_API_KEY` 등)
3. 재배포

## 5. 자동 배포 설정

GitHub 연동 시:
- `main` 브랜치에 푸시하면 자동으로 재배포됩니다
- Pull Request 생성 시 미리보기 배포 URL이 자동 생성됩니다

## 6. 문제 해결

### 빌드 실패 시

1. **로컬에서 빌드 테스트**
   ```bash
   npm run build
   ```
   로컬에서 실패하면 Netlify에서도 실패합니다.

2. **Node 버전 확인**
   - Netlify에서 Node 버전을 명시적으로 설정하세요
   - `Site settings` → `Build & deploy` → `Environment` → `Node version`

3. **빌드 로그 확인**
   - Netlify 대시보드의 `Deploys` 탭에서 상세 로그 확인

### 라우팅 문제 (404 에러)

- `netlify.toml` 파일이 이미 생성되어 있어 SPA 라우팅이 자동으로 처리됩니다.
- 문제가 있다면 Netlify 대시보드에서 `Site settings` → `Build & deploy` → `Redirects and rewrites` 확인

## 7. 추가 최적화 (선택사항)

### 커스텀 도메인 설정

1. Netlify 대시보드 → `Domain settings`
2. `Add custom domain` 클릭
3. 도메인 입력 및 DNS 설정 안내 따르기

### HTTPS 자동 설정

- Netlify는 자동으로 HTTPS를 제공합니다
- 커스텀 도메인도 자동으로 HTTPS 적용됩니다

## 완료!

이제 프로젝트가 Netlify에 배포되어 전 세계 어디서나 접속할 수 있습니다! 🎉
