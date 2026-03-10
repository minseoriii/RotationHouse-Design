# RotationHouse - 가족용 집안일 관리 앱 🏠

React Native + Expo로 만든 집안일 분배 및 관리를 위한 모바일 애플리케이션입니다.

## 주요 기능

- **일정 탭**: 오늘의 할 일 목록 조회 및 대타 신청
- **공간 탭**: 집안의 공간별 집안일 관리
- **알림 탭**: 대타 요청 알림 및 수락/거절
- **설정 탭**: 주간 평가 및 통계 확인

## 설치 및 실행 방법

### 사전 요구사항
- Node.js 및 npm 설치
- Expo Go 앱 (iOS/Android)

### 설치 단계

1. **저장소 클론**
   ```bash
   git clone https://github.com/minseoriii/RotationHouse-Design.git
   cd RotationHouseReactNativeVersion
   ```

2. **의존성 설치**
   ```bash
   npm install
   ```

3. **Expo 서버 시작**
   ```bash
   npx expo start --go
   ```

4. **앱 실행**
   - QR 코드가 터미널에 표시됩니다
   - **Android**: Expo Go 앱에서 QR 코드 스캔
   - **iOS**: 카메라 앱에서 QR 코드 스캔 → Expo Go에서 열기

## 기술 스택

- **프레임워크**: React Native + Expo
- **언어**: TypeScript
- **네비게이션**: React Navigation (Bottom Tab Navigator)
- **상태관리**: Zustand (useAppStore)
- **아이콘**: Feather Icons + Material Community Icons
- **스타일링**: React Native StyleSheet

## 프로젝트 구조

```
app/
├── screens/          # 스크린 컴포넌트들
│   ├── ScheduleScreen.tsx
│   ├── SpaceScreen.tsx
│   ├── NotificationsScreen.tsx
│   ├── SettingsScreen.tsx
│   └── ...
├── components/       # 재사용 가능한 컴포넌트
│   ├── shared/      # 공유 UI 컴포넌트
│   └── chore/       # 집안일 관련 컴포넌트
├── navigation/      # 네비게이션 설정
├── state/          # 상태관리 (Zustand)
└── styles/         # 색상 팔레트 등
```

## 주요 화면

### 일정 탭
- 오늘의 할 일 진행률 표시
- 집안일 완료/미완료 체크
- 대타 신청 기능

### 공간 탭
- 공간(방)별 집안일 관리
- 집안일 수정/삭제
- 주기 설정 (매일, 주1회, 주2회, 격주, 월1회, 맞춤설정)

### 알림 탭
- 받은 대타 요청 목록
- 수락/거절 옵션

### 설정 탭
- 가족 구성원별 완료율 통계
- 주간 만족도 평가

## 개발 가이드

### 새로운 스크린 추가
1. `app/screens/NewScreen.tsx` 생성
2. `app/navigation/RootNavigator.tsx`에 등록

### 상태 관리
```typescript
import { useAppStore } from '../state/app-store';

const { chores, addChore, updateChore } = useAppStore();
```

### 네비게이션
```typescript
// 스크린 간 이동
navigation.navigate('ScreenName');

// 뒤로 가기
navigation.goBack();
```

## 문제 해결

### Expo 포트 충돌
```bash
# 다른 포트 사용
npx expo start --go --port 8084
```

### 캐시 제거 후 시작
```bash
npx expo start --go --clear
```

## 학습 자료

- [Expo 문서](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [React Native 가이드](https://reactnative.dev/)

## 라이센스

MIT

## 문의 및 지원

프로젝트에 대한 질문이 있으면 GitHub Issues를 통해 문의해주세요.
