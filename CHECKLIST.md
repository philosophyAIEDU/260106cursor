# 프로젝트 실행 체크리스트

배포 전에 다음 항목들을 확인하세요.

## ✅ 로컬 테스트

- [ ] `npm install` 성공적으로 완료
- [ ] `npm run dev` 실행 시 브라우저에서 페이지가 정상 표시됨
- [ ] 폼 입력 필드가 모두 정상 작동함
- [ ] 이메일 유효성 검사가 작동함 (잘못된 이메일 입력 시 에러 표시)
- [ ] 필수 필드 검사 작동함 (성함, 이메일 비어있을 때 에러 표시)
- [ ] 연락처 유효성 검사 작동함
- [ ] 라디오 버튼(직위) 선택 가능
- [ ] 체크박스(세션 선택) 선택 가능
- [ ] 토글 스위치(점심 식사) 작동함
- [ ] "신청하기" 버튼 클릭 시 로딩 스피너 표시됨
- [ ] 제출 후 성공 모달 팝업 표시됨
- [ ] 모달 닫기 후 폼이 초기화됨
- [ ] 참가자 목록에 신청 정보가 표시됨
- [ ] 페이지 새로고침 후에도 참가자 목록이 유지됨 (localStorage 작동 확인)
- [ ] `npm run build` 성공적으로 완료
- [ ] `npm run preview` 실행 시 프로덕션 빌드가 정상 작동함

## ✅ Git 설정

- [ ] `git init` 완료
- [ ] `.gitignore` 파일 확인 (node_modules, dist 제외됨)
- [ ] 모든 파일 커밋 완료 (`git add .` → `git commit`)

## ✅ GitHub 업로드

- [ ] GitHub에 새 저장소 생성 완료
- [ ] 원격 저장소 연결 완료 (`git remote add origin`)
- [ ] 코드 푸시 완료 (`git push -u origin main`)
- [ ] GitHub에서 파일들이 정상적으로 보임

## ✅ Netlify 배포

- [ ] Netlify 계정 생성/로그인 완료
- [ ] GitHub 저장소 연동 완료
- [ ] 빌드 설정 확인:
  - Build command: `npm run build`
  - Publish directory: `dist`
- [ ] 배포 성공
- [ ] 배포된 사이트에서 모든 기능 정상 작동 확인
- [ ] 모바일 화면에서도 정상 작동 확인

## 🐛 문제 발생 시

### npm install 실패
```bash
# Node.js 버전 확인 (v18 이상 권장)
node --version

# npm 캐시 클리어
npm cache clean --force

# 다시 시도
npm install
```

### 빌드 실패
```bash
# 로컬에서 먼저 테스트
npm run build

# 에러 메시지 확인 후 해결
```

### Netlify 배포 실패
1. Netlify 대시보드 → Deploys 탭에서 로그 확인
2. Node 버전 설정: Site settings → Build & deploy → Environment → Node version: `18`

## 완료!

모든 체크리스트를 완료했다면 프로젝트가 정상적으로 배포되었습니다! 🎉
