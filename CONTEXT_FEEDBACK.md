# Context 사용 제안에 대한 피드백

## 현재 구조 분석

### 현재 상태 관리 방식
- `useGetCurrentLocation()`: React Query로 현재 위치 가져오기 (페이지 로드 시 1회)
- `selectedCoordinates`: MainPage에서 `useState`로 관리
- Props 전달: MainPage → LocationSearchSection (Sidebar)로 4개 props 전달
- 데이터 소비: MainPage의 Content에서 `useGetWeather` 사용

### 컴포넌트 트리 구조
```
MainPage
├── SideLayout.Sidebar
│   └── LocationSearchSection (props: 4개)
└── SideLayout.Content
    └── useGetWeather (lat, lon 사용)
```

## Context 사용 제안의 의도 분석

### 제안하신 이유
1. **Props Drilling 회피**: "중앙 컴포넌트에서 값을 props로 주고받고 하는 꼬라지가 안예쁨"
2. **상태 중앙화**: 현재 위치를 Context에서 initial로 관리
3. **확장성**: 추후 custom 위치 카드 기능 추가 시 대비
4. **명확한 책임 분리**: Context는 `useGetWeather`에 사용할 값을 전달하는 목적

## 피드백: Context 사용이 필요한가?

### ❌ 현재 단계에서는 Context 사용을 권장하지 않음

#### 1. Props Drilling 문제가 실제로 존재하지 않음
- **현재 상황**: MainPage → LocationSearchSection으로 **단 1단계**만 전달
- **Props 개수**: 4개 (selectedCoordinates, setSelectedCoordinates, currentLat, currentLon)
- **실제 Props Drilling**: 보통 3단계 이상, 여러 컴포넌트를 거칠 때 문제가 됨
- **결론**: 현재는 Props Drilling이 아니라 단순한 Props 전달이며, 이는 React의 정상적인 패턴

#### 2. 컴포넌트 트리가 얕음
- MainPage 하나의 페이지에서만 사용
- Sidebar와 Content가 형제 관계로, 공통 부모(MainPage)에서 상태 관리가 자연스러움
- Context는 깊은 트리에서 유용하지만, 현재 구조에서는 오히려 불필요한 추상화

#### 3. React Query와의 중복 관리
- `useGetCurrentLocation`은 이미 `useQuery`로 구현되어 있음
- React Query가 캐싱, 에러 처리, 로딩 상태를 이미 관리
- Context로 다시 감싸면 상태 관리가 이중화되어 복잡도만 증가

#### 4. 불필요한 리렌더링 위험
- Context 값이 변경되면 모든 Consumer가 리렌더링
- 현재는 `selectedCoordinates`만 변경되면 되는데, Context 사용 시 불필요한 리렌더링 가능성
- (memoization으로 해결 가능하지만, 추가 복잡도 발생)

#### 5. 확장성에 대한 과도한 최적화
- "추후 custom 위치 카드 기능"은 아직 구체화되지 않은 요구사항
- YAGNI 원칙: "You Aren't Gonna Need It" - 필요할 때 리팩토링하는 것이 더 나음
- 현재 요구사항에 맞는 최소한의 구현이 더 유지보수하기 좋음

## 대안 제안

### 현재 구조 유지 (권장)
```typescript
// MainPage.tsx
const { latitude: currentLat, longitude: currentLon } = useGetCurrentLocation();
const [selectedCoordinates, setSelectedCoordinates] = useState<LocationCoordinates | null>(null);
const lat = selectedCoordinates?.lat ?? currentLat ?? undefined;
const lon = selectedCoordinates?.lon ?? currentLon ?? undefined;
```

**장점:**
- 단순하고 명확함
- Props 전달이 1단계뿐이라 문제 없음
- React Query의 장점을 그대로 활용
- 불필요한 추상화 없음

### Context가 정말 필요한 경우

다음 조건이 **모두** 충족될 때만 고려:

1. **컴포넌트 트리가 3단계 이상 깊어질 때**
   - 예: MainPage → Layout → Sidebar → SearchSection → ResultItem

2. **여러 페이지에서 동일한 위치 상태를 공유해야 할 때**
   - 예: MainPage, MapPage, SettingsPage 모두에서 위치 정보 필요

3. **복잡한 상태 로직이 여러 곳에 분산될 때**
   - 예: 위치 선택, 위치 히스토리, 즐겨찾기 등이 여러 컴포넌트에 분산

4. **Custom 위치 카드 기능이 실제로 구현될 때**
   - 그때 Context 또는 Zustand 도입 검토

### 만약 Context를 사용한다면

**주의사항:**
- Context를 값과 setter로 분리하여 불필요한 리렌더링 방지
- React Query와의 중복 관리 최소화
- Provider 범위를 최소화 (MainPage만 감싸기)

```typescript
// 예시 (권장하지 않지만, 사용한다면)
const LocationStateContext = createContext<LocationCoordinates | null>(null);
const LocationDispatchContext = createContext<...>(...);

// 값과 setter 분리로 리렌더링 최적화
```

## 결론

### 현재는 Context 사용을 권장하지 않음

**이유:**
1. Props Drilling 문제가 실제로 존재하지 않음 (1단계 전달)
2. 컴포넌트 트리가 얕아 Context의 이점이 없음
3. React Query로 이미 상태 관리가 잘 되고 있음
4. 과도한 추상화는 오히려 복잡도만 증가시킴

**제안하신 이유는 이해되지만:**
- "Props 주고받는 게 안 예쁨" → 실제로는 1단계 전달로 문제 없음
- "Context에서 initial로 관리" → React Query가 이미 그 역할을 함
- "확장성" → 필요할 때 리팩토링하는 것이 더 나음

**권장 사항:**
- 현재 구조 유지
- Custom 위치 카드 기능이 실제로 필요해지면 그때 Context 또는 Zustand 도입 검토
- 만약 여러 페이지에서 공유가 필요해지면 그때 전역 상태 관리 도입

## 추가 고려사항

### Zustand 언급에 대해
주석에서 "zustand에 넣어뒀다"고 언급하셨는데:
- **Custom 위치 카드 저장**: Zustand나 localStorage가 적합할 수 있음
- **현재 선택된 위치**: Context나 로컬 state로 충분
- **역할 분리**: 저장소(Zustand)와 현재 선택(Context/State)은 다른 목적

### 아키텍처 관점
현재 FSD(Feature-Sliced Design) 구조를 사용 중:
- `entities/weather`: 비즈니스 로직
- `features/weather`: 기능 단위
- `widgets/locationSearch`: 복합 컴포넌트
- `pages/MainPage`: 페이지 조합

이 구조에서는 각 레이어가 명확한 책임을 가지므로, Context 없이도 잘 작동함.

