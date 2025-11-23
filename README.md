# Todo Backend API

Node.js, Express, MongoDB를 사용한 할일 관리 백엔드 API

## 📁 프로젝트 구조

```
todo-backend/
├── controllers/          # 비즈니스 로직 (Controller)
│   └── todoController.js # Todo 관련 모든 기능
├── models/               # 데이터베이스 모델 (Model)
│   └── Todo.js           # Todo 스키마
├── routers/              # API 라우팅 (Router)
│   ├── index.js          # 메인 라우터
│   └── todoRoutes.js     # Todo 라우트
├── node_modules/         # 의존성 패키지
├── .env                  # 환경 변수 (git에서 제외)
├── .gitignore            # Git 무시 파일
├── index.js              # 서버 진입점
├── package.json          # 프로젝트 설정
└── README.md             # 프로젝트 문서
```

## 🚀 시작하기

### 필수 요구사항

- Node.js (v18 이상 권장)
- MongoDB (로컬 또는 MongoDB Atlas)
- npm 또는 yarn

### 설치

1. 의존성 패키지 설치:
```bash
npm install
```

2. 환경 변수 설정 (`.env` 파일 생성):
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/todo-db
NODE_ENV=development
```

### 실행

```bash
# 서버 시작
node index.js

# 또는 개발 모드 (nodemon 사용)
npm run dev
```

서버가 실행되면: `http://localhost:5000`

## 📋 API 엔드포인트

### 기본 정보

| 메서드 | 엔드포인트 | 설명 |
|--------|-----------|------|
| GET | `/` | API 정보 및 헬스 체크 |

### 할일 조회

| 메서드 | 엔드포인트 | 설명 |
|--------|-----------|------|
| GET | `/api/todos` | 모든 할일 조회 |
| GET | `/api/todos/:id` | 특정 할일 조회 |

### 할일 생성

| 메서드 | 엔드포인트 | 설명 |
|--------|-----------|------|
| POST | `/api/todos` | 새 할일 생성 |

### 할일 수정

| 메서드 | 엔드포인트 | 설명 |
|--------|-----------|------|
| PUT | `/api/todos/:id` | 할일 전체 수정 |
| PATCH | `/api/todos/:id/toggle` | 완료 상태 토글 |

### 할일 삭제

| 메서드 | 엔드포인트 | 설명 |
|--------|-----------|------|
| DELETE | `/api/todos/:id` | 할일 삭제 |

## 📝 API 사용 예시

### 1. 모든 할일 조회 (GET)

**요청:**
```bash
GET http://localhost:5000/api/todos
```

**응답:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "65f...",
      "title": "Node.js 공부하기",
      "description": "Express와 MongoDB 학습",
      "completed": false,
      "priority": "high",
      "tags": ["학습", "개발"],
      "createdAt": "2024-11-23T...",
      "updatedAt": "2024-11-23T..."
    }
  ]
}
```

### 2. 할일 생성 (POST)

**요청:**
```bash
POST http://localhost:5000/api/todos
Content-Type: application/json

{
  "title": "프로젝트 완성하기",
  "description": "Todo 앱 백엔드 개발",
  "priority": "high",
  "dueDate": "2024-12-31",
  "tags": ["프로젝트", "개발"]
}
```

**응답:**
```json
{
  "success": true,
  "message": "할일이 성공적으로 생성되었습니다.",
  "data": {
    "_id": "65f...",
    "title": "프로젝트 완성하기",
    "description": "Todo 앱 백엔드 개발",
    "completed": false,
    "priority": "high",
    "dueDate": "2024-12-31T00:00:00.000Z",
    "tags": ["프로젝트", "개발"],
    "createdAt": "2024-11-23T...",
    "updatedAt": "2024-11-23T..."
  }
}
```

### 3. 특정 할일 조회 (GET)

**요청:**
```bash
GET http://localhost:5000/api/todos/65f...
```

**응답:**
```json
{
  "success": true,
  "data": {
    "_id": "65f...",
    "title": "프로젝트 완성하기",
    "completed": false,
    ...
  }
}
```

### 4. 할일 수정 (PUT)

**요청:**
```bash
PUT http://localhost:5000/api/todos/65f...
Content-Type: application/json

{
  "title": "프로젝트 완성하기 (수정됨)",
  "completed": true,
  "priority": "medium"
}
```

**응답:**
```json
{
  "success": true,
  "message": "할일이 성공적으로 수정되었습니다.",
  "data": {
    "_id": "65f...",
    "title": "프로젝트 완성하기 (수정됨)",
    "completed": true,
    "priority": "medium",
    ...
  }
}
```

### 5. 완료 상태 토글 (PATCH)

**요청:**
```bash
PATCH http://localhost:5000/api/todos/65f.../toggle
```

**응답:**
```json
{
  "success": true,
  "message": "할일이 완료로 변경되었습니다.",
  "data": {
    "_id": "65f...",
    "completed": true,
    ...
  }
}
```

### 6. 할일 삭제 (DELETE)

**요청:**
```bash
DELETE http://localhost:5000/api/todos/65f...
```

**응답:**
```json
{
  "success": true,
  "message": "할일이 성공적으로 삭제되었습니다.",
  "data": {
    "_id": "65f...",
    "title": "프로젝트 완성하기",
    ...
  }
}
```

## 🗃️ 데이터베이스 스키마

### Todo 모델

| 필드 | 타입 | 필수 | 기본값 | 설명 |
|------|------|------|--------|------|
| title | String | ✅ | - | 할일 제목 (최대 200자) |
| description | String | ❌ | - | 할일 설명 (최대 1000자) |
| completed | Boolean | ❌ | false | 완료 여부 |
| priority | String | ❌ | medium | 우선순위 (low/medium/high) |
| dueDate | Date | ❌ | - | 마감일 |
| tags | Array[String] | ❌ | [] | 태그 목록 |
| createdAt | Date | 자동 | - | 생성 시간 |
| updatedAt | Date | 자동 | - | 수정 시간 |

## 🛠️ 기술 스택

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose
- **기타**: CORS, dotenv

## 📦 주요 패키지

- `express` - 웹 프레임워크
- `mongoose` - MongoDB ODM
- `cors` - CORS 미들웨어
- `dotenv` - 환경 변수 관리
- `nodemon` (개발용) - 자동 재시작

## 🏗️ 아키텍처

이 프로젝트는 **MVC 패턴**을 따릅니다:

- **Model** (`models/`): 데이터베이스 스키마 정의
- **Controller** (`controllers/`): 비즈니스 로직 처리
- **Router** (`routers/`): API 엔드포인트 라우팅

### 코드 분리 원칙

✅ **라우터**: 경로 정의와 컨트롤러 연결만 담당
✅ **컨트롤러**: 실제 비즈니스 로직 처리
✅ **모델**: 데이터 구조와 유효성 검사

이러한 분리를 통해:
- 코드 재사용성 향상
- 유지보수 용이
- 테스트 작성 쉬움
- 확장성 증대

## 🔧 개발 환경

```bash
# 의존성 설치
npm install

# 개발 모드 실행 (자동 재시작)
npm run dev

# 프로덕션 모드 실행
npm start
```

## 📄 라이선스

ISC

## 👨‍💻 개발자

- 프로젝트: Todo Backend API
- 버전: 1.0.0
