import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, typography, spacing } from '../theme';
import CustomButton from '../components/CustomButton';

export const LoginScreen: React.FC = () => {
  const navigation = useNavigation();

  // 로그인 핸들러들
  const handleKakaoLogin = () => {
    console.log('카카오톡 로그인 시도');
    // TODO: 카카오톡 로그인 구현
    // 임시로 메인 화면으로 이동
    navigation.navigate('Main' as never);
  };

  const handleGoogleLogin = () => {
    console.log('구글 로그인 시도');
    // TODO: 구글 로그인 구현
    // 임시로 메인 화면으로 이동
    navigation.navigate('Main' as never);
  };

  const handleAppleLogin = () => {
    console.log('애플 로그인 시도');
    // TODO: 애플 로그인 구현
    // 임시로 메인 화면으로 이동
    navigation.navigate('Main' as never);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary.main} />
      
      {/* 앱 제목 */}
      <View style={styles.header}>
        <Text style={styles.appTitle}>FocusTree</Text>
        <Text style={styles.appSubtitle}>집중력이 자라는 나무</Text>
      </View>

      {/* 로그인 버튼들 */}
      <View style={styles.loginSection}>
        <CustomButton
          title="카카오톡으로 로그인"
          onPress={handleKakaoLogin}
          variant="outline"
          size="large"
          style={styles.kakaoButton}
          icon="💬"
        />
        
        <CustomButton
          title="구글로 로그인"
          onPress={handleGoogleLogin}
          variant="outline"
          size="large"
          style={styles.googleButton}
          icon="🔍"
        />
        
        <CustomButton
          title="Apple로 로그인"
          onPress={handleAppleLogin}
          variant="outline"
          size="large"
          style={styles.appleButton}
          icon="🍎"
        />
      </View>

      {/* 하단 정보 */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          로그인하여 나만의 집중력 나무를 키워보세요
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    paddingTop: spacing.xxl * 2,
    paddingBottom: spacing.xxl,
  },
  appTitle: {
    ...typography.h1,
    color: colors.primary.main,
    marginBottom: spacing.sm,
    fontWeight: 'bold',
  },
  appSubtitle: {
    ...typography.h4,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  loginSection: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
  },
  kakaoButton: {
    backgroundColor: '#FEE500',
    borderColor: '#FEE500',
  },
  googleButton: {
    borderColor: colors.border,
  },
  appleButton: {
    borderColor: colors.border,
  },
  footer: {
    alignItems: 'center',
    paddingBottom: spacing.xxl,
    paddingHorizontal: spacing.xl,
  },
  footerText: {
    ...typography.body2,
    color: colors.text.hint,
    textAlign: 'center',
    lineHeight: 20,
  },
});
