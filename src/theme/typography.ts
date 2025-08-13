import { Platform } from 'react-native';
import { fonts } from './fonts';

export const typography = {
  // 제목 스타일
  h1: {
    fontSize: 32,
    fontWeight: 'bold' as const,
    lineHeight: 40,
    letterSpacing: -0.5,
    fontFamily: fonts.custom.bold,  // 직접 다운로드한 폰트 사용
  },
  
  h2: {
    fontSize: 28,
    fontWeight: 'bold' as const,
    lineHeight: 36,
    letterSpacing: -0.25,
    fontFamily: fonts.custom.bold,  // 직접 다운로드한 폰트 사용
  },
  
  h3: {
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 32,
    letterSpacing: 0,
    fontFamily: fonts.custom.medium,  // 직접 다운로드한 폰트 사용
  },
  
  h4: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
    letterSpacing: 0.15,
    fontFamily: fonts.custom.regular,  // 온글잎 대롱체 적용
  },
  
  h5: {
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 24,
    letterSpacing: 0.15,
    fontFamily: fonts.custom.regular,  // 온글잎 대롱체 적용
  },
  
  h6: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 22,
    letterSpacing: 0.15,
    fontFamily: fonts.custom.regular,  // 온글잎 대롱체 적용
  },
  
  // 본문 텍스트
  body1: {
    fontSize: 16,
    fontWeight: 'normal' as const,
    lineHeight: 24,
    letterSpacing: 0.5,
    fontFamily: fonts.custom.regular,  // 직접 다운로드한 폰트 사용
  },
  
  body2: {
    fontSize: 14,
    fontWeight: 'normal' as const,
    lineHeight: 20,
    letterSpacing: 0.25,
    fontFamily: fonts.custom.regular,  // 온글잎 대롱체 적용
  },
  
  // 버튼 텍스트
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 24,
    letterSpacing: 0.5,
    textTransform: 'uppercase' as const,
    fontFamily: fonts.custom.regular,  // 온글잎 대롱체 적용
  },
  
  // 캡션
  caption: {
    fontSize: 12,
    fontWeight: 'normal' as const,
    lineHeight: 16,
    letterSpacing: 0.4,
    fontFamily: fonts.custom.regular,  // 온글잎 대롱체 적용
  },
  
  // 오버라인
  overline: {
    fontSize: 10,
    fontWeight: '500' as const,
    lineHeight: 14,
    letterSpacing: 1.5,
    textTransform: 'uppercase' as const,
    fontFamily: fonts.custom.regular,  // 온글잎 대롱체 적용
  },
  
  // 특별한 스타일
  display: {
    fontSize: 48,
    fontWeight: 'bold' as const,
    lineHeight: 56,
    letterSpacing: -1,
    fontFamily: fonts.custom.bold,  // 온글잎 대롱체 적용
  },
  
  // 타이머 전용
  timer: {
    fontSize: 72,
    fontWeight: 'bold' as const,
    lineHeight: 80,
    letterSpacing: -2,
    fontFamily: fonts.custom.bold,  // 온글잎 대롱체 적용
  },
  
  // 화분 이름
  plantName: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
    letterSpacing: 0.15,
    fontFamily: fonts.custom.regular,  // 온글잎 대롱체 적용
  },
};

export default typography;
