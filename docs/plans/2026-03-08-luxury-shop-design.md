# 명품 편집샵 홈페이지 디자인

## 개요

| 항목 | 내용 |
|------|------|
| 프로젝트 | 멀티브랜드 명품 편집샵 홈페이지 |
| 유형 | 온라인 쇼핑몰 (결제 없음, 카카오톡/전화 문의) |
| 타겟 | 국내 고객, 한국어 단일 |
| 규모 | 소규모 (5~10개 브랜드, 상품 100개 이하) |
| 디자인 | 미니멀 럭셔리 (흰/검 기반, 여백, 타이포 중심) |
| 기술 스택 | 순수 HTML / CSS / JS (SPA) |
| 데이터 관리 | JSON 파일 |

## 디자인 원칙

- **폰트**: 본문 Pretendard, 강조/로고 Cormorant Garamond (영문 세리프)
- **컬러**: `#000` (블랙), `#fff` (화이트), `#888` (그레이), `#f5f5f5` (배경)
- **여백**: 넉넉한 패딩, 콘텐츠 최대 너비 1200px
- **전환**: 페이지 간 fade 애니메이션 (300ms)
- **반응형**: 모바일 퍼스트 대응

## 파일 구조

```
/luxury-shop
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js              ← 라우터 + 앱 초기화
│   ├── pages/
│   │   ├── home.js          ← 메인 페이지
│   │   ├── brands.js        ← 브랜드 목록
│   │   ├── shop.js          ← 상품 목록 + 필터
│   │   └── product.js       ← 상품 상세
│   └── components/
│       ├── header.js        ← 헤더
│       └── footer.js        ← 푸터
├── data/
│   ├── brands.json          ← 브랜드 데이터
│   └── products.json        ← 상품 데이터
└── images/
    ├── hero/
    ├── brands/
    └── products/
```

## 페이지 설계

### 1. 메인 페이지 (Home)

**섹션 구성:**

1. **히어로**: 풀스크린 이미지 (100vh), 오버레이 텍스트 + "SHOP NOW" CTA
2. **브랜드 로고**: 가로 나열 (5~10개), hover 시 opacity 변화
3. **NEW ARRIVALS**: 추천 상품 그리드 (4~6개), `isNew: true` 상품 표시
4. **카카오톡 문의 배너**: CTA 섹션

**인터랙션:**
- 히어로: 스크롤 시 미세한 패럴랙스
- 상품 카드: hover 시 이미지 확대 (scale 1.03)
- 각 섹션: 진입 시 fade-up 스크롤 애니메이션

### 2. 브랜드 목록 페이지 (Brands)

**레이아웃**: 2열 그리드 (모바일 1열)

**브랜드 카드:**
- 대표 이미지 (3:2 비율)
- 브랜드명 (영문)
- 한 줄 설명
- hover: 반투명 오버레이 + "VIEW COLLECTION →"
- 클릭 → 해당 브랜드 필터된 Shop 페이지

### 3. 상품 목록 페이지 (Shop)

**필터 시스템:**
- 카테고리 탭: 전체 / 가방 / 지갑 / 의류 / 액세서리
- 브랜드 드롭다운: brands.json에서 자동 생성
- 정렬: 최신순 / 가격 낮은순 / 가격 높은순
- URL 해시 반영: `#shop?brand=gucci&category=bag`

**상품 카드 (3열, 모바일 2열):**
- 이미지 (1:1 정사각형)
- 브랜드명 (회색, 작은 글씨)
- 상품명
- 가격 (₩ 포맷, 천 단위 콤마)
- hover: 이미지 확대 + 두 번째 이미지 전환

### 4. 상품 상세 페이지 (Product Detail)

**레이아웃**: 2컬럼 (좌: 이미지, 우: 정보), 모바일 세로 배치

**좌측 - 이미지 갤러리:**
- 메인 이미지 + dot 인디케이터
- 스와이프/클릭 전환
- 클릭 시 라이트박스 (전체화면 확대)

**우측 - 상품 정보:**
- 브랜드명 (클릭 → 해당 브랜드 Shop 필터)
- 상품명 (Cormorant Garamond)
- 가격
- 상품 설명 (2~3줄)
- 카카오톡 문의 버튼 (주요 CTA, 검정 배경)
- 전화 문의 버튼 (서브 CTA, 흰 배경 + 검정 테두리)

**모바일**: CTA 버튼 하단 고정 (sticky bottom)

**문의 동작:**
- 카카오톡: 채널 채팅 링크 (상품명 자동 포함)
- 전화: `tel:` 링크

## 네비게이션

- 고정 상단 헤더 (스크롤 시 축소)
- 메뉴: LOGO, BRANDS, SHOP, CONTACT
- 미니멀 푸터: 상호명, 카카오톡, 인스타그램

## 데이터 스키마

### brands.json

```json
[
  {
    "id": "gucci",
    "name": "GUCCI",
    "description": "이탈리아 럭셔리 하우스, 1921",
    "image": "images/brands/gucci.jpg"
  }
]
```

### products.json

```json
[
  {
    "id": "gucci-marmont-bag",
    "brand": "gucci",
    "name": "GG 마몽 숄더백",
    "category": "bag",
    "price": 2350000,
    "images": ["images/products/gucci-marmont-1.jpg", "images/products/gucci-marmont-2.jpg"],
    "description": "GG 마몽 라인의 시그니처 숄더백...",
    "isNew": true
  }
]
```

## 카테고리 정의

| ID | 이름 | 설명 |
|----|------|------|
| bag | 가방 | 숄더백, 토트백, 클러치 등 |
| wallet | 지갑 | 장지갑, 반지갑, 카드케이스 |
| clothing | 의류 | 재킷, 코트, 드레스 등 |
| accessory | 액세서리 | 벨트, 스카프, 주얼리 등 |
