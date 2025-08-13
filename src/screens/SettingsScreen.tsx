import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
  TextInput,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTimerStore } from '../store/timerStore';
import { colors, typography, spacing } from '../theme';
import CustomButton from '../components/CustomButton';
import Card from '../components/Card';

export const SettingsScreen: React.FC = () => {
  const navigation = useNavigation();
  const { settings, updateSettings } = useTimerStore();
  
  const [focusDuration, setFocusDuration] = useState(settings.focusDuration.toString());
  const [breakDuration, setBreakDuration] = useState(settings.breakDuration.toString());
  const [longBreakDuration, setLongBreakDuration] = useState(settings.longBreakDuration.toString());
  const [todayGoalDuration, setTodayGoalDuration] = useState(settings.todayGoalDuration?.toString() || '240');

  // 로그아웃 핸들러
  const handleLogout = () => {
    Alert.alert(
      '로그아웃',
      '정말로 로그아웃하시겠습니까?',
      [
        {
          text: '취소',
          style: 'cancel',
        },
        {
          text: '로그아웃',
          style: 'destructive',
          onPress: () => {
            // TODO: 실제 로그아웃 로직 구현 (토큰 삭제, 상태 초기화 등)
            console.log('로그아웃 실행');
            navigation.navigate('Login' as never);
          },
        },
      ]
    );
  };

  // 설정 저장
  const saveSettings = () => {
    const newSettings = {
      focusDuration: parseInt(focusDuration) || 25,
      breakDuration: parseInt(breakDuration) || 5,
      longBreakDuration: parseInt(longBreakDuration) || 15,
      todayGoalDuration: parseInt(todayGoalDuration) || 240,
    };

    // 유효성 검사
    if (newSettings.focusDuration < 1 || newSettings.focusDuration > 120) {
      Alert.alert('오류', '집중 시간은 1-120분 사이여야 합니다.');
      return;
    }
    if (newSettings.breakDuration < 1 || newSettings.breakDuration > 30) {
      Alert.alert('오류', '휴식 시간은 1-30분 사이여야 합니다.');
      return;
    }
    if (newSettings.longBreakDuration < 1 || newSettings.longBreakDuration > 60) {
      Alert.alert('오류', '긴 휴식 시간은 1-60분 사이여야 합니다.');
      return;
    }
    if (newSettings.todayGoalDuration < 30 || newSettings.todayGoalDuration > 1440) {
      Alert.alert('오류', '오늘의 목표 시간은 30-1440분(24시간) 사이여야 합니다.');
      return;
    }

    updateSettings(newSettings);
    Alert.alert('성공', '설정이 저장되었습니다.');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 헤더 */}
      <View style={styles.header}>
        <Text style={styles.title}>설정</Text>
        <Text style={styles.subtitle}>앱을 나만의 방식으로 커스터마이징하세요 ⚙️</Text>
      </View>

      {/* 타이머 설정 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⏰ 타이머 설정</Text>
        
        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>집중 시간 (분)</Text>
          <TextInput
            style={styles.input}
            value={focusDuration}
            onChangeText={setFocusDuration}
            keyboardType="numeric"
            placeholder="25"
            maxLength={3}
          />
        </View>

        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>휴식 시간 (분)</Text>
          <TextInput
            style={styles.input}
            value={breakDuration}
            onChangeText={setBreakDuration}
            keyboardType="numeric"
            placeholder="5"
            maxLength={2}
          />
        </View>

        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>긴 휴식 시간 (분)</Text>
          <TextInput
            style={styles.input}
            value={longBreakDuration}
            onChangeText={setLongBreakDuration}
            keyboardType="numeric"
            placeholder="15"
            maxLength={2}
          />
        </View>

        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>오늘의 목표 시간 (분)</Text>
          <TextInput
            style={styles.input}
            value={todayGoalDuration}
            onChangeText={setTodayGoalDuration}
            keyboardType="numeric"
            placeholder="240"
            maxLength={4}
          />
        </View>

        <CustomButton
          title="설정 저장"
          onPress={saveSettings}
          variant="primary"
          size="medium"
          style={styles.saveButton}
        />
      </View>

      {/* 자동 시작 설정 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🔄 자동 시작</Text>
        
        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>휴식 후 자동으로 집중 시작</Text>
          <Switch
            value={settings.autoStartPomodoros}
            onValueChange={(value) => updateSettings({ autoStartPomodoros: value })}
            trackColor={{ false: '#ecf0f1', true: '#27ae60' }}
            thumbColor={settings.autoStartPomodoros ? '#fff' : '#f4f3f4'}
          />
        </View>

        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>집중 후 자동으로 휴식 시작</Text>
          <Switch
            value={settings.autoStartBreaks}
            onValueChange={(value) => updateSettings({ autoStartBreaks: value })}
            trackColor={{ false: '#ecf0f1', true: '#27ae60' }}
            thumbColor={settings.autoStartBreaks ? '#fff' : '#f4f3f4'}
          />
        </View>
      </View>

      {/* 알림 설정 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🔔 알림 설정</Text>
        
        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>소리 알림</Text>
          <Switch
            value={settings.soundEnabled}
            onValueChange={(value) => updateSettings({ soundEnabled: value })}
            trackColor={{ false: '#ecf0f1', true: '#27ae60' }}
            thumbColor={settings.soundEnabled ? '#fff' : '#f4f3f4'}
          />
        </View>

        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>진동 알림</Text>
          <Switch
            value={settings.vibrationEnabled}
            onValueChange={(value) => updateSettings({ vibrationEnabled: value })}
            trackColor={{ false: '#ecf0f1', true: '#27ae60' }}
            thumbColor={settings.vibrationEnabled ? '#fff' : '#f4f3f4'}
          />
        </View>
      </View>

      {/* 앱 정보 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ℹ️ 앱 정보</Text>
        
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>앱 버전</Text>
          <Text style={styles.infoValue}>1.0.0</Text>
        </View>

        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>개발자</Text>
          <Text style={styles.infoValue}>Calain</Text>
        </View>

        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>문의</Text>
          <Text style={styles.infoValue}>doeun110011@gmail.com</Text>
        </View>
      </View>

      {/* 데이터 관리 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🗄️ 데이터 관리</Text>
        
        <CustomButton
          title="데이터 초기화"
          onPress={() => Alert.alert('알림', '데이터 초기화 기능은 준비 중입니다.')}
          variant="outline"
          size="medium"
          style={styles.dangerButton}
        />

        <CustomButton
          title="화분 리셋"
          onPress={() => Alert.alert('알림', '화분 리셋 기능은 준비 중입니다.')}
          variant="outline"
          size="medium"
          style={styles.dangerButton}
        />
      </View>

      {/* 계정 관리 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>👤 계정 관리</Text>
        
        <CustomButton
          title="🚪 로그아웃"
          onPress={handleLogout}
          variant="outline"
          size="large"
          style={styles.logoutButton}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: spacing.xl,
    paddingTop: spacing.xxl * 2,
    backgroundColor: colors.primary.main,
    alignItems: 'center',
  },
  title: {
    ...typography.h1,
    color: colors.primary.contrast,
    marginBottom: spacing.sm,
    fontWeight: 'bold',
  },
  subtitle: {
    ...typography.body1,
    color: colors.primary.contrast,
    textAlign: 'center',
    opacity: 0.9,
  },
  section: {
    margin: spacing.xl,
    padding: spacing.xl,
    backgroundColor: colors.card,
    borderRadius: spacing.cardRadius,
    elevation: 3,
    shadowColor: colors.text.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  settingLabel: {
    ...typography.body1,
    color: colors.text.primary,
    flex: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: spacing.sm,
    padding: spacing.sm,
    width: 80,
    textAlign: 'center',
    fontSize: 16,
  },
  saveButton: {
    marginTop: spacing.lg,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  infoLabel: {
    ...typography.body1,
    color: colors.text.primary,
  },
  infoValue: {
    ...typography.body1,
    color: colors.text.secondary,
  },
  dangerButton: {
    marginBottom: spacing.sm,
  },
  logoutButton: {
    borderColor: colors.error,
    borderWidth: 2,
  },
});
