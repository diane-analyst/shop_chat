# 배포 가이드

이 프로젝트를 배포하는 여러 방법을 안내합니다.

## 🚀 방법 1: Vercel (추천 - 가장 쉬움)

Vercel은 React/Vite 프로젝트에 최적화되어 있고, 자동 배포가 가능합니다.

### 단계별 가이드

1. **GitHub에 코드 업로드**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Vercel 배포**
   - [vercel.com](https://vercel.com)에 접속
   - GitHub 계정으로 로그인
   - "Add New Project" 클릭
   - GitHub 저장소 선택
   - 프로젝트 설정:
     - Framework Preset: **Vite**
     - Build Command: `npm run build`
     - Output Directory: `dist`
   - "Deploy" 클릭

3. **자동 배포**
   - 이후 `main` 브랜치에 푸시할 때마다 자동으로 배포됩니다
   - 배포된 URL은 `https://your-project-name.vercel.app` 형식입니다

### Vercel CLI로 배포 (선택사항)

```bash
npm i -g vercel
vercel
```

---

## 🌐 방법 2: Netlify

Netlify도 무료이고 사용하기 쉽습니다.

### 단계별 가이드

1. **GitHub에 코드 업로드** (위와 동일)

2. **Netlify 배포**
   - [netlify.com](https://netlify.com)에 접속
   - GitHub 계정으로 로그인
   - "Add new site" → "Import an existing project"
   - GitHub 저장소 선택
   - 빌드 설정:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - "Deploy site" 클릭

3. **자동 배포**
   - `main` 브랜치에 푸시할 때마다 자동 배포

### Netlify CLI로 배포 (선택사항)

```bash
npm i -g netlify-cli
netlify deploy --prod
```

---

## 📦 방법 3: GitHub Pages

GitHub 저장소를 사용한다면 GitHub Pages도 좋은 선택입니다.

### 설정 파일 생성

프로젝트 루트에 `.github/workflows/deploy.yml` 파일을 생성하세요 (아래 파일 참고).

### 단계별 가이드

1. **GitHub에 코드 업로드**

2. **GitHub Actions 설정**
   - 저장소의 "Settings" → "Pages" 이동
   - Source를 "GitHub Actions"로 선택

3. **자동 배포**
   - `.github/workflows/deploy.yml` 파일이 있으면 자동으로 배포됩니다

---

## ☁️ 방법 4: Cloudflare Pages

Cloudflare Pages는 빠르고 무료입니다.

### 단계별 가이드

1. **GitHub에 코드 업로드**

2. **Cloudflare Pages 배포**
   - [dash.cloudflare.com](https://dash.cloudflare.com)에 접속
   - "Workers & Pages" → "Create application" → "Pages" → "Connect to Git"
   - GitHub 저장소 선택
   - 빌드 설정:
     - Framework preset: **Vite**
     - Build command: `npm run build`
     - Build output directory: `dist`
   - "Save and Deploy" 클릭

---

## 🔧 로컬 빌드 테스트

배포 전에 로컬에서 빌드가 잘 되는지 확인하세요:

```bash
# 의존성 설치
npm install

# 빌드
npm run build

# 빌드 결과 미리보기
npm run preview
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

---

## 📝 환경 변수 설정 (필요한 경우)

환경 변수가 필요한 경우:

- **Vercel**: 프로젝트 Settings → Environment Variables
- **Netlify**: Site settings → Environment variables
- **Cloudflare Pages**: Settings → Environment variables

---

## 🎯 추천

- **가장 쉬움**: Vercel
- **가장 빠름**: Cloudflare Pages
- **GitHub 통합**: GitHub Pages
- **다양한 기능**: Netlify

---

## ❓ 문제 해결

### 빌드 오류가 발생하는 경우

1. `npm install`이 제대로 실행되었는지 확인
2. `npm run build`를 로컬에서 실행하여 오류 확인
3. Node.js 버전 확인 (v18 이상 권장)

### 라우팅 문제

SPA(Single Page Application)이므로 서버 설정이 필요할 수 있습니다. 각 플랫폼의 설정에서:
- **Vercel**: `vercel.json` 파일 생성 (아래 참고)
- **Netlify**: `_redirects` 파일 생성 (아래 참고)

