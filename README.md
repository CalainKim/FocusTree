# 🌱 FocusTree - 집중력이 자라는 나무

FocusTree는 Pomodoro 타이머를 사용하여 집중력을 향상시키고, 성장하는 화분을 통해 성취감을 느낄 수 있는 React Native 앱입니다.

## ✨ 주요 기능

### 🎯 **Pomodoro 타이머**
- 집중 시간: 25분 (기본값, 설정 가능)
- 휴식 시간: 5분 (기본값, 설정 가능)
- 긴 휴식: 15분 (4세션마다)
- 자동 시작 옵션
- 소리 및 진동 알림

### 🌿 **화분 성장 시스템**
- 집중 시간에 따른 경험치 획득
- 레벨업 시 화분 진화
- 물주기 기능으로 성장 촉진
- 아름다운 애니메이션 효과

### 📊 **통계 및 분석**
- 일일/주간 집중 시간 통계
- 완료된 세션 수 추적
- 목표 달성률 시각화
- 성취 기록 관리

### 🏆 **소셜 및 랭킹**
- 친구들과 집중 시간 비교
- 주간 랭킹 시스템
- 카카오톡 연동
- 응원 및 댓글 기능

### ⚙️ **개인화 설정**
- 타이머 시간 커스터마이징
- 오늘의 목표 시간 설정
- 테마 및 폰트 설정
- 알림 설정

## 🛠️ 기술 스택

- **Frontend**: React Native (TypeScript)
- **State Management**: Zustand
- **Data Fetching**: React Query
- **Navigation**: React Navigation
- **Animations**: React Native Animated API, Lottie
- **Charts**: Victory Native
- **Backend**: Next.js (예정)
- **Database**: Firebase Firestore (예정)
- **Authentication**: Firebase Auth (예정)

## 🚀 시작하기

### 필수 요구사항
- Node.js 18+
- React Native CLI
- Android Studio (Android 개발용)
- Xcode (iOS 개발용, macOS만)

### 설치 및 실행

1. **저장소 클론**
```bash
git clone [your-repository-url]
cd FocusTreeApp
```

2. **의존성 설치**
```bash
npm install
```

3. **iOS 의존성 설치 (macOS만)**
```bash
cd ios && pod install && cd ..
```

4. **앱 실행**
```bash
# Android
npx react-native run-android

# iOS
npx react-native run-ios
```

## 📱 화면 구성

### 주요 화면
- **로그인**: 카카오톡, 구글, 애플 로그인
- **홈**: 오늘의 목표, 빠른 시작, 상태 요약
- **타이머**: Pomodoro 타이머 및 진행 상황
- **화분**: 현재 화분 상태 및 성장 정보
- **통계**: 집중 시간 통계 및 차트
- **랭킹**: 친구들과의 비교 및 소셜 기능
- **설정**: 앱 설정 및 계정 관리

## 🎨 디자인 시스템

### 색상
- **Primary**: 메인 브랜드 컬러
- **Secondary**: 보조 컬러
- **Accent**: 강조 컬러
- **Background**: 배경색
- **Surface**: 카드 및 컴포넌트 배경

### 타이포그래피
- **Custom Font**: 온글잎 대롱체
- **Hierarchy**: h1~h6, body1~body2, caption 등
- **Responsive**: 화면 크기에 따른 적응형 폰트 크기

### 컴포넌트
- **CustomButton**: 재사용 가능한 버튼 컴포넌트
- **Card**: 일관된 카드 디자인
- **Spacing**: 체계적인 여백 시스템

## 🔧 개발 환경 설정

### 폰트 추가
1. 폰트 파일을 `assets/fonts/` 폴더에 복사
2. `react-native.config.js` 설정 확인
3. `src/theme/fonts.ts`에서 폰트명 설정
4. 앱 재빌드

### 환경 변수
```bash
# .env 파일 생성
FIREBASE_API_KEY=your_api_key
FIREBASE_PROJECT_ID=your_project_id
```

## 📋 개발 로드맵

### Phase 1 (완료) ✅
- [x] 기본 UI/UX 구현
- [x] Pomodoro 타이머 기능
- [x] 화분 성장 시스템
- [x] 기본 통계 기능
- [x] 로그인 화면
- [x] 설정 화면
- [x] 랭킹 및 소셜 기능

### Phase 2 (진행 중) 🚧
- [ ] Firebase 연동
- [ ] 실제 인증 시스템
- [ ] 데이터베이스 연동
- [ ] 푸시 알림

### Phase 3 (예정) 📅
- [ ] 백엔드 API 개발
- [ ] 실시간 기능
- [ ] 고급 통계 및 분석
- [ ] 성능 최적화

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 👨‍💻 개발자

**Calain** - [doeun110011@gmail.com](mailto:doeun110011@gmail.com)

## 🙏 감사의 말

- React Native 커뮤니티
- 오픈소스 라이브러리 개발자들
- 디자인 영감을 준 앱들

---

**FocusTree**로 당신의 집중력을 키워보세요! 🌱✨
