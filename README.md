# 🎨 PicoArt v9

**AI 명화 스타일 변환 서비스 - 98개 큐레이션 명화 데이터베이스**

## 🆕 v9 주요 변경사항

### v8 → v9 업그레이드
- ❌ **명화 수동 업로드** 제거
- ✅ **98개 큐레이션 명화 데이터베이스** 추가
- ✅ **카테고리별 탐색** (9개 미술 사조 / 5명 거장)
- ✅ **명화 선택 UI** 추가
- 🔜 **AI 자동 매칭** (Phase 2)

## 📊 명화 데이터베이스

### 미술 사조 (63개)
1. 그리스-로마 (7개)
2. 비잔틴-이슬람 (7개)
3. 르네상스 (7개)
4. 바로크 (7개)
5. 로코코 (7개)
6. 낭만주의 (7개)
7. 인상주의 (7개)
8. 포비즘 (7개)
9. 표현주의 (7개)

### 거장 작품 (35개)
1. 구스타프 클림트 (7개)
2. 앙리 마티스 (7개)
3. 에드바르 뭉크 (7개)
4. 파블로 피카소 (7개)
5. 빈센트 반 고흐 (7개)

**총 98개 명화**

## 🚀 빠른 시작

### 1. 의존성 설치
```bash
npm install
```

### 2. 로컬 실행
```bash
npm run dev
```

브라우저에서 http://localhost:3000 접속

### 3. Vercel 배포
```bash
npm run deploy
```

## 📂 프로젝트 구조

```
picoart-v9/
├── index.html              # 메인 UI
├── artwork-database.json   # 98개 명화 데이터베이스
├── api/
│   └── nst.js             # Vercel Serverless Function
├── package.json
├── vercel.json
└── README.md
```

## 🎯 사용 방법

### Step 1: 사진 업로드
- 변환할 사진을 선택합니다

### Step 2: 명화 선택
- **미술 사조** 또는 **거장** 탭 선택
- 원하는 카테고리 클릭
- 명화 썸네일 클릭하여 선택

### Step 3: 변환 시작
- "AI 스타일 변환 시작" 버튼 클릭
- 30-60초 대기
- 결과 이미지 다운로드

## 🔑 환경 설정

### Hugging Face Token
현재 토큰이 하드코딩되어 있습니다:
```
hf_WFeedtdI4eRewZzg1k1vCHnmXXVhEZuCU
```

### 보안을 위한 환경변수 설정 (권장)
1. Vercel Dashboard → Settings → Environment Variables
2. `HUGGING_FACE_TOKEN` 추가

## ⚠️ 현재 개발 상태

### ✅ 완료
- [x] 98개 명화 데이터베이스 구조화
- [x] 카테고리 선택 UI
- [x] 명화 선택 기능
- [x] 프론트엔드 완성

### 🚧 진행 중
- [ ] 명화 이미지 파일 실제 연동
- [ ] API 연동 완성
- [ ] 로컬/배포 테스트

### 🔜 예정 (Phase 2)
- [ ] AI 자동 명화 매칭
- [ ] 색상 분석 알고리즘
- [ ] 사진 유형별 추천

## 📸 스크린샷

(추후 추가)

## 🔧 기술 스택

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Vercel Serverless Functions
- **AI:** Hugging Face Spaces (Neural Style Transfer)
- **Deployment:** Vercel

## 📊 API 명세

### POST /api/nst

**Request Body:**
```json
{
  "token": "hf_xxx",
  "photoBase64": "base64_encoded_photo",
  "styleBase64": "base64_encoded_style"
}
```

**Response:**
```json
{
  "success": true,
  "imageUrl": "https://...",
  "message": "변환 완료!"
}
```

## 🎨 명화 데이터 형식

```json
{
  "id": "greek_01",
  "name": "아우구스투스 조각상",
  "file": "greek_01_augustus_prima_porta.jpg"
}
```

## 🐛 문제 해결

### 1. 명화 이미지가 표시되지 않음
- 현재 placeholder 이미지를 사용 중입니다
- 실제 명화 이미지 파일을 `public/artworks/` 폴더에 추가해야 합니다

### 2. API 호출 실패
- Hugging Face Token이 유효한지 확인
- 네트워크 연결 확인

### 3. 느린 처리 속도
- Neural Style Transfer는 30-60초 소요됩니다
- Cold start 시 더 오래 걸릴 수 있습니다

## 📝 다음 개발 계획

### Phase 1: 이미지 연동 (완료 예정: 2025년 11월)
- [ ] 98개 명화 이미지 파일 준비
- [ ] CDN 또는 Vercel Static 사용
- [ ] 썸네일 최적화

### Phase 2: AI 매칭 (완료 예정: 2025년 12월)
- [ ] 색상 분석 알고리즘
- [ ] 사진 유형 분류 (인물/풍경/추상)
- [ ] 자동 추천 시스템

### Phase 3: 고급 기능 (2026년 1월)
- [ ] 화풍 강도 조절
- [ ] 배치 처리
- [ ] 프리미엄 기능

## 📄 라이선스

MIT License

## 👨‍💻 개발자

**정우**
- GitHub: https://github.com/jeongwoo78/picoart-v9
- 특허: 10-2018-0016297, 10-2018-0122600

---

**버전:** v9.0.0 (개발 중)  
**최종 업데이트:** 2025년 10월 29일
