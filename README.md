# 🚀 바이브 투두 앱 (Vibe Todo App)

> React, Vite로 구축된 현대적이고 세련된 할일 관리 애플리케이션으로, Vite 공식 웹사이트에서 영감을 받은 정교한 다크 테마를 적용했습니다.

## ✨ 주요 기능

### 🎯 핵심 기능
- **사용자 인증**: JWT 토큰을 사용한 보안 로그인/회원가입 시스템
  - **스마트 에러 처리**: 존재하지 않는 사용자와 비밀번호 오류를 구분하여 명확한 안내
  - **회원가입 유도**: 미등록 사용자에게 회원가입 링크 제공
- **할일 관리**: 풍부한 메타데이터와 함께 할일 생성, 조회, 수정, 삭제
- **우선순위 시스템**: 높음, 보통, 낮음 우선순위 레벨과 시각적 표시
- **마감일**: 마감일 설정 및 연체 알림과 함께 추적
- **상태 추적**: 시각적 피드백과 함께 완료된 할일 표시
- **검색 및 필터**: 제목, 설명, 우선순위, 상태별로 할일 검색
- **벌크 작업**: 여러 할일을 선택하여 일괄 삭제

### 🎨 현대적인 UI/UX
- **다크 테마**: Vite 디자인에서 영감을 받은 정교한 그라데이션 배경
- **글래스모피즘**: 백드롭 블러 효과가 적용된 반투명 카드
- **반응형 디자인**: 데스크톱, 태블릿, 모바일 기기에 최적화
- **부드러운 애니메이션**: 호버 효과, 전환 효과, 로딩 상태
- **접근성**: ARIA 레이블, 키보드 네비게이션, 포커스 관리
- **키보드 단축키**: Ctrl+K (검색), Ctrl+Enter (할일 추가) 등 효율적인 작업 지원
- **실시간 알림**: 성공/에러 메시지를 통한 사용자 피드백

### 📊 통계 대시보드
- **실시간 통계**: 전체 할일, 완료된 할일 수, 완료율
- **시각적 표시**: 색상으로 구분된 우선순위 레벨 및 상태 배지
- **진행률 추적**: 완료율 메트릭으로 생산성 모니터링

## 🛠️ 기술 스택

### 프론트엔드
- **React 19.1.1**: 최신 React 기능과 훅을 사용한 현대적인 개발
- **Vite 7.1.6**: 빠른 빌드 도구 및 개발 서버
- **CSS3**: 최신 기능을 활용한 커스텀 스타일링 (Grid, Flexbox, Gradients)
- **Context API**: 인증 및 할일 관리를 위한 상태 관리
- **커스텀 훅**: useTodos, useNotification 등 재사용 가능한 로직
- **Inter 폰트**: Google Fonts의 모던한 타이포그래피

### 백엔드
- **Node.js**: JavaScript 런타임 환경
- **Express.js**: 웹 애플리케이션 프레임워크
- **MongoDB**: 데이터 지속성을 위한 NoSQL 데이터베이스
- **Mongoose**: MongoDB 객체 모델링 및 스키마 검증
- **JWT**: 인증을 위한 JSON Web Tokens
- **bcryptjs**: 비밀번호 해싱 및 보안
- **CORS**: Cross-Origin Resource Sharing 설정
- **dotenv**: 환경변수 관리

## 🚀 시작하기

### 필수 요구사항
- Node.js (v16 이상)
- npm 또는 yarn
- MongoDB (로컬 또는 클라우드 인스턴스)

### 설치 방법

1. **저장소 클론**
   ```bash
   git clone https://github.com/cheoleunheo/vibe-todo-frontend.git
   cd vibe-todo-frontend
   ```

2. **의존성 설치**
   ```bash
   npm install
   ```

3. **백엔드 설정**
   ```bash
   # 백엔드 클론 및 설정
   git clone https://github.com/cheoleunheo/vibe-todo-backend.git
   cd vibe-todo-backend
   npm install
   
   # 백엔드 서버 시작
   npm run dev
   ```

4. **프론트엔드 개발 서버 시작**
   ```bash
   # 프론트엔드 디렉토리에서
   npm run dev
   ```

5. **애플리케이션 접속**
   - 프론트엔드: http://localhost:5173
   - 백엔드 API: http://localhost:5000

## 📁 프로젝트 구조

```
vibe-todo-frontend/
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   ├── AuthForm.jsx          # 로그인/회원가입 폼 (스마트 에러 처리)
│   │   │   └── AuthForm.css          # 인증 폼 스타일링
│   │   ├── Todo/
│   │   │   ├── TodoApp.jsx           # 메인 할일 애플리케이션
│   │   │   ├── TodoApp.css           # 메인 앱 스타일링
│   │   │   ├── AddTodoForm.jsx       # 새 할일 추가 폼 (키보드 단축키)
│   │   │   ├── AddTodoForm.css       # 추가 폼 스타일링
│   │   │   ├── TodoFilters.jsx       # 검색 및 필터 컨트롤
│   │   │   ├── TodoFilters.css       # 필터 스타일링
│   │   │   ├── TodoItem.jsx          # 개별 할일 항목 (벌크 선택)
│   │   │   ├── TodoItem.css          # 할일 항목 스타일링
│   │   │   ├── TodoList.jsx          # 할일 목록 컨테이너
│   │   │   ├── TodoList.css          # 목록 스타일링
│   │   │   ├── EditTodoModal.jsx     # 할일 편집 모달
│   │   │   ├── EditTodoModal.css     # 모달 스타일링
│   │   │   ├── StatsCards.jsx        # 통계 표시
│   │   │   └── StatsCards.css        # 통계 스타일링
│   │   ├── Header.jsx                # 애플리케이션 헤더
│   │   ├── Header.css                # 헤더 스타일링
│   │   ├── Notification.jsx          # 실시간 알림 시스템
│   │   └── Notification.css          # 알림 스타일링
│   ├── contexts/
│   │   └── AuthContext.jsx           # 전역 인증 상태 관리
│   ├── hooks/
│   │   ├── useTodos.js               # 할일 관리 훅
│   │   └── useNotification.js        # 알림 관리 훅
│   ├── services/
│   │   └── api.js                    # API 서비스 레이어 (토큰 관리)
│   ├── utils/
│   │   ├── dateUtils.js              # 날짜 유틸리티 함수
│   │   └── priorityUtils.js          # 우선순위 유틸리티 함수
│   │   └── auth.js                   # 인증 서비스
│   ├── utils/
│   │   └── constants.js              # 애플리케이션 상수
│   ├── App.jsx                       # 메인 애플리케이션 컴포넌트
│   ├── App.css                       # 전역 애플리케이션 스타일
│   ├── main.jsx                      # 애플리케이션 진입점
│   └── index.css                     # 전역 스타일 및 CSS 리셋
├── index.html                        # HTML 템플릿
├── package.json                      # 의존성 및 스크립트
└── README.md                         # 프로젝트 문서
```

## 🎨 디자인 시스템

### 색상 팔레트
- **주요 배경**: `linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)`
- **강조 색상**: `#646cff`, `#747bff` (Vite에서 영감받은 보라/파랑색)
- **텍스트**: `#ffffff` (주요), `rgba(255, 255, 255, 0.7)` (보조)
- **글래스 효과**: `rgba(255, 255, 255, 0.05)` 배경과 `backdrop-filter: blur(10px)`

### 타이포그래피
- **폰트 패밀리**: Inter (Google Fonts)
- **두께**: 300, 400, 500, 600, 700
- **계층구조**: 제목과 본문 텍스트를 위한 명확한 타이포그래피 스케일

### 컴포넌트
- **카드**: 미묘한 테두리가 있는 글래스모피즘 효과
- **버튼**: 호버 애니메이션이 있는 그라데이션 배경
- **폼**: 포커스 상태가 있는 반투명 입력 필드
- **모달**: 부드러운 전환 효과가 있는 블러 배경

## 🔧 API 엔드포인트

### 인증
- `POST /api/auth/register` - 사용자 회원가입
- `POST /api/auth/login` - 사용자 로그인 (스마트 에러 처리 포함)
- `GET /api/auth/me` - 현재 사용자 정보 조회

### 할일 관리
- `GET /api/todos` - 사용자의 모든 할일 조회 (필터링 지원)
- `POST /api/todos` - 새 할일 생성
- `PUT /api/todos/:id` - 할일 수정
- `PATCH /api/todos/:id/toggle` - 할일 완료 상태 토글
- `DELETE /api/todos/:id` - 할일 삭제
- `GET /api/todos/stats/summary` - 할일 통계 조회
- `GET /api/todos/due-soon` - 마감일 임박 할일 조회

### 시스템
- `GET /api/health` - 서버 상태 및 데이터베이스 연결 확인

## 🛡️ 에러 처리 및 사용자 경험

### 스마트 인증 에러 처리
- **사용자 없음**: "존재하지 않는 사용자입니다. 회원가입을 먼저 진행해주세요."
- **비밀번호 오류**: "비밀번호가 올바르지 않습니다. 다시 확인해주세요."
- **입력값 누락**: "이메일과 비밀번호를 모두 입력해주세요."
- **회원가입 유도**: 미등록 사용자에게 회원가입 링크 자동 제공

### 네트워크 에러 처리
- **CORS 설정**: 프론트엔드(5173)와 백엔드(5000) 간 안전한 통신
- **토큰 관리**: JWT 토큰 자동 갱신 및 만료 처리
- **연결 실패**: 서버 연결 불가 시 명확한 안내 메시지

### 사용자 피드백
- **실시간 알림**: 성공/에러/경고 메시지 자동 표시
- **로딩 상태**: 작업 진행 중 시각적 피드백
- **키보드 단축키**: 효율적인 작업을 위한 단축키 지원

## 🚀 배포

### 프론트엔드 (Vercel/Netlify)
```bash
npm run build
# dist/ 폴더를 호스팅 플랫폼에 배포
```

### 백엔드 (Railway/Heroku)
```bash
# 환경 변수에 MongoDB 연결 문자열이 설정되어 있는지 확인
npm start
```

## 🤝 기여하기

1. 저장소를 포크하세요
2. 기능 브랜치를 생성하세요 (`git checkout -b feature/amazing-feature`)
3. 변경사항을 커밋하세요 (`git commit -m '멋진 기능 추가'`)
4. 브랜치에 푸시하세요 (`git push origin feature/amazing-feature`)
5. Pull Request를 열어주세요

## 📝 라이선스

이 프로젝트는 MIT 라이선스 하에 있습니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

## 🙏 감사의 말

- **Vite 팀**: 아름다운 디자인 영감과 빠른 개발 환경을 제공해주셔서 감사합니다
- **React 커뮤니티**: 현대적인 훅과 컴포넌트 생태계를 제공해주셔서 감사합니다
- **MongoDB**: 유연하고 강력한 NoSQL 데이터베이스 솔루션을 제공해주셔서 감사합니다
- **Express.js**: 간단하고 확장 가능한 웹 프레임워크를 제공해주셔서 감사합니다
- **Google Fonts**: Inter 폰트로 더욱 세련된 타이포그래피를 제공해주셔서 감사합니다

## 📞 지원

질문이나 도움이 필요하시면:
- GitHub에서 이슈를 열어주세요
- 문서를 확인해주세요
- 관리자에게 연락해주세요

---

**React, Vite, 그리고 현대적인 웹 기술로 ❤️을 담아 제작되었습니다**