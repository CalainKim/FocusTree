export const spacing = {
  // 기본 간격 단위 (8px 기준)
  xs: 4,    // 4px
  sm: 8,    // 8px
  md: 16,   // 16px
  lg: 24,   // 24px
  xl: 32,   // 32px
  xxl: 48,  // 48px
  xxxl: 64, // 64px
  
  // 특별한 간격
  screenPadding: 20,      // 화면 여백
  cardPadding: 16,        // 카드 내부 여백
  buttonPadding: 12,      // 버튼 내부 여백
  sectionSpacing: 32,     // 섹션 간 간격
  itemSpacing: 16,        // 아이템 간 간격
  
  // 컴포넌트 크기
  buttonHeight: 48,       // 버튼 높이
  inputHeight: 56,        // 입력 필드 높이
  cardRadius: 12,         // 카드 모서리 반경
  buttonRadius: 8,        // 버튼 모서리 반경
  avatarSize: 40,         // 아바타 크기
  
  // 그림자
  shadow: {
    small: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 4,
    },
    large: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.2,
      shadowRadius: 16,
      elevation: 8,
    },
  },
};

export default spacing;
