import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTimerStore } from '../store/timerStore';
import { usePlantStore } from '../store/plantStore';
import { colors, typography, spacing } from '../theme';
import CustomButton from '../components/CustomButton';
import Card from '../components/Card';

const { width } = Dimensions.get('window');

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation();
  const { completedSessions, totalFocusTime, currentSession, settings } = useTimerStore();
  const { currentPlant } = usePlantStore();

  // 오늘의 목표 계산 (설정에서 가져온 값 사용)
  const todayGoal = settings.todayGoalDuration || 240;
  const todayProgress = Math.min((totalFocusTime / todayGoal) * 100, 100);

  // 오늘의 통계
  const todayStats = {
    focusTime: totalFocusTime,
    sessions: completedSessions,
    goal: todayGoal,
    progress: todayProgress,
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 헤더 */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerText}>
            <Text style={styles.title}>FocusTree</Text>
            <Text style={styles.subtitle}>오늘도 집중해서 성장해요! 🌱</Text>
          </View>
          <TouchableOpacity
            style={styles.settingsButton}
            onPress={() => navigation.navigate('Settings' as never)}
            activeOpacity={0.7}
          >
            <Text style={styles.settingsIcon}>⚙️</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 오늘의 목표 */}
      <Card variant="elevated" padding="large" style={styles.goalCard}>
        <Text style={styles.goalTitle}>오늘의 목표</Text>
        <View style={styles.goalProgress}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${todayStats.progress}%` },
              ]}
            />
          </View>
          <Text style={styles.progressText}>
            {todayStats.focusTime}분 / {todayStats.goal}분
          </Text>
        </View>
        <Text style={styles.goalPercentage}>
          {Math.round(todayStats.progress)}% 달성
        </Text>
      </Card>

      {/* 빠른 시작 */}
      <Card variant="elevated" padding="large" style={styles.quickStartCard}>
        <Text style={styles.quickStartTitle}>빠른 시작</Text>
        <View style={styles.quickStartButtons}>
          <CustomButton
            title="🍅 25분 집중"
            onPress={() => {}}
            variant="primary"
            size="medium"
            style={styles.quickStartButton}
          />
          <CustomButton
            title="☕ 5분 휴식"
            onPress={() => {}}
            variant="secondary"
            size="medium"
            style={styles.quickStartButton}
          />
        </View>
      </Card>

      {/* 현재 상태 */}
      <Card variant="elevated" padding="large" style={styles.statusCard}>
        <Text style={styles.statusTitle}>현재 상태</Text>
        <View style={styles.statusContent}>
          <View style={styles.statusItem}>
            <Text style={styles.statusLabel}>완료된 세션</Text>
            <Text style={styles.statusValue}>{todayStats.sessions}개</Text>
          </View>
          <View style={styles.statusItem}>
            <Text style={styles.statusLabel}>총 집중 시간</Text>
            <Text style={styles.statusValue}>{todayStats.focusTime}분</Text>
          </View>
          {currentPlant && (
            <View style={styles.statusItem}>
              <Text style={styles.statusLabel}>화분 레벨</Text>
              <Text style={styles.statusValue}>레벨 {currentPlant.level}</Text>
            </View>
          )}
        </View>
      </Card>

      {/* 최근 활동 */}
      <Card variant="elevated" padding="large" style={styles.recentActivityCard}>
        <Text style={styles.recentActivityTitle}>최근 활동</Text>
        <View style={styles.recentActivityContent}>
          <Text style={styles.recentActivityText}>
            {todayStats.sessions > 0
              ? `오늘 ${todayStats.sessions}개의 집중 세션을 완료했어요! 🎉`
              : '아직 집중 세션이 없어요. 첫 번째 세션을 시작해보세요!'}
          </Text>
        </View>
      </Card>

      {/* 팁 */}
      <Card variant="outlined" padding="large" style={styles.tipCard}>
        <Text style={styles.tipTitle}>💡 오늘의 팁</Text>
        <Text style={styles.tipText}>
          짧은 휴식도 집중력 향상에 도움이 됩니다. 25분 집중 후 5분 휴식을 취해보세요!
        </Text>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: spacing.screenPadding,
    paddingTop: 40,
    backgroundColor: colors.primary.main,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerText: {
    flex: 1,
    alignItems: 'center',
  },
  settingsButton: {
    padding: spacing.sm,
  },
  settingsIcon: {
    fontSize: 32,
    color: colors.primary.contrast,
    fontWeight: 'bold',
  },
  title: {
    ...typography.h1,
    color: colors.primary.contrast,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body1,
    color: colors.primary.contrast,
    opacity: 0.9,
    textAlign: 'center',
  },
  goalCard: {
    margin: spacing.screenPadding,
  },
  goalTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  goalProgress: {
    marginBottom: spacing.sm,
  },
  progressBar: {
    width: '100%',
    height: 12,
    backgroundColor: colors.surface,
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary.main,
    borderRadius: 6,
  },
  progressText: {
    textAlign: 'center',
    ...typography.body1,
    color: colors.text.secondary,
    fontWeight: '600',
  },
  goalPercentage: {
    textAlign: 'center',
    ...typography.h5,
    color: colors.primary.main,
  },
  quickStartCard: {
    margin: spacing.screenPadding,
  },
  quickStartTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  quickStartButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: spacing.md,
  },
  quickStartButton: {
    flex: 1,
    maxWidth: 150,
  },
  statusCard: {
    margin: spacing.screenPadding,
  },
  statusTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  statusContent: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statusItem: {
    alignItems: 'center',
  },
  statusLabel: {
    ...typography.body2,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
  },
  statusValue: {
    ...typography.h5,
    color: colors.text.primary,
  },
  recentActivityCard: {
    margin: spacing.screenPadding,
  },
  recentActivityTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  recentActivityContent: {
    alignItems: 'center',
  },
  recentActivityText: {
    ...typography.body1,
    color: colors.text.secondary,
    lineHeight: 22,
  },
  tipCard: {
    margin: spacing.screenPadding,
    marginBottom: spacing.xl,
    backgroundColor: colors.accent.main,
    opacity: 0.2,
  },
  tipTitle: {
    ...typography.h5,
    color: colors.text.primary,
    marginBottom: spacing.sm,
    fontWeight: 'bold',
  },
  tipText: {
    ...typography.body2,
    color: colors.text.primary,
    lineHeight: 20,
    fontWeight: '500',
  },
});
