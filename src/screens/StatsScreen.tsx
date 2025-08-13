import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { useTimerStore } from '../store/timerStore';
import { usePlantStore } from '../store/plantStore';
import { colors, typography, spacing } from '../theme';
import Card from '../components/Card';

const { width } = Dimensions.get('window');

export const StatsScreen: React.FC = () => {
  const { completedSessions, totalFocusTime } = useTimerStore();
  const { currentPlant } = usePlantStore();

  // 주간 통계 (임시 데이터)
  const weeklyStats = [
    { day: '월', time: 120, sessions: 3 },
    { day: '화', time: 150, sessions: 4 },
    { day: '수', time: 90, sessions: 2 },
    { day: '목', time: 180, sessions: 5 },
    { day: '금', time: 200, sessions: 6 },
    { day: '토', time: 60, sessions: 1 },
    { day: '일', time: 30, sessions: 1 },
  ];

  // 총 통계
  const totalStats = {
    totalFocusTime,
    totalSessions: completedSessions,
    averageSessionTime: completedSessions > 0 ? Math.round(totalFocusTime / completedSessions) : 0,
    bestDay: weeklyStats.reduce((best, current) => 
      current.time > best.time ? current : best
    ),
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 헤더 */}
      <View style={styles.header}>
        <Text style={styles.title}>통계</Text>
        <Text style={styles.subtitle}>나의 집중 기록을 확인해보세요 📊</Text>
      </View>

      {/* 총 통계 */}
      <Card variant="elevated" padding="large" style={styles.totalStatsCard}>
        <Text style={styles.cardTitle}>총 통계</Text>
        <View style={styles.totalStatsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{totalStats.totalFocusTime}</Text>
            <Text style={styles.statLabel}>총 집중 시간 (분)</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{totalStats.totalSessions}</Text>
            <Text style={styles.statLabel}>완료된 세션</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{totalStats.averageSessionTime}</Text>
            <Text style={styles.statLabel}>평균 세션 (분)</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{totalStats.bestDay.day}</Text>
            <Text style={styles.statLabel}>가장 집중한 요일</Text>
          </View>
        </View>
      </Card>

      {/* 주간 통계 */}
      <Card variant="elevated" padding="large" style={styles.weeklyStatsCard}>
        <Text style={styles.cardTitle}>주간 통계</Text>
        <View style={styles.weeklyChart}>
          {weeklyStats.map((day, index) => (
            <View key={index} style={styles.dayColumn}>
              <View style={styles.barContainer}>
                <View
                  style={[
                    styles.bar,
                    {
                      height: Math.max((day.time / 200) * 100, 20),
                      backgroundColor: day.time > 150 ? colors.primary.main : colors.secondary.main,
                    },
                  ]}
                />
              </View>
              <Text style={styles.dayLabel}>{day.day}</Text>
              <Text style={styles.dayValue}>{day.time}분</Text>
            </View>
          ))}
        </View>
      </Card>

      {/* 성취 기록 */}
      <Card variant="elevated" padding="large" style={styles.achievementsCard}>
        <Text style={styles.cardTitle}>성취 기록</Text>
        <View style={styles.achievementsList}>
          <View style={styles.achievementItem}>
            <Text style={styles.achievementIcon}>🎯</Text>
            <View style={styles.achievementContent}>
              <Text style={styles.achievementTitle}>첫 번째 세션</Text>
              <Text style={styles.achievementDescription}>
                첫 번째 집중 세션을 완료했습니다
              </Text>
            </View>
          </View>
          
          {completedSessions >= 5 && (
            <View style={styles.achievementItem}>
              <Text style={styles.achievementIcon}>🔥</Text>
              <View style={styles.achievementContent}>
                <Text style={styles.achievementTitle}>열정의 시작</Text>
                <Text style={styles.achievementDescription}>
                  5개의 세션을 완료했습니다
                </Text>
              </View>
            </View>
          )}
          
          {totalFocusTime >= 120 && (
            <View style={styles.achievementItem}>
              <Text style={styles.achievementIcon}>⏰</Text>
              <View style={styles.achievementContent}>
                <Text style={styles.achievementTitle}>시간 관리자</Text>
                <Text style={styles.achievementDescription}>
                  2시간 이상 집중했습니다
                </Text>
              </View>
            </View>
          )}
          
          {currentPlant && currentPlant.level >= 3 && (
            <View style={styles.achievementItem}>
              <Text style={styles.achievementIcon}>🌿</Text>
              <View style={styles.achievementContent}>
                <Text style={styles.achievementTitle}>성장의 증거</Text>
                <Text style={styles.achievementDescription}>
                  화분이 레벨 3에 도달했습니다
                </Text>
              </View>
            </View>
          )}
        </View>
      </Card>

      {/* 목표 설정 */}
      <Card variant="elevated" padding="large" style={styles.goalsCard}>
        <Text style={styles.cardTitle}>목표 설정</Text>
        <View style={styles.goalsList}>
          <View style={styles.goalItem}>
            <Text style={styles.goalIcon}>🎯</Text>
            <View style={styles.goalContent}>
              <Text style={styles.goalTitle}>일일 목표</Text>
              <Text style={styles.goalDescription}>
                하루 4시간 집중하기
              </Text>
              <View style={styles.goalProgress}>
                <View style={styles.goalProgressBar}>
                  <View
                    style={[
                      styles.goalProgressFill,
                      { width: `${Math.min((totalFocusTime / 240) * 100, 100)}%` },
                    ]}
                  />
                </View>
                <Text style={styles.goalProgressText}>
                  {Math.round(Math.min((totalFocusTime / 240) * 100, 100))}%
                </Text>
              </View>
            </View>
          </View>
        </View>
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
    backgroundColor: colors.secondary.main,
    alignItems: 'center',
  },
  title: {
    ...typography.h1,
    color: colors.secondary.contrast,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body1,
    color: colors.secondary.contrast,
    opacity: 0.9,
    textAlign: 'center',
  },
  totalStatsCard: {
    margin: spacing.screenPadding,
  },
  cardTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  totalStatsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statItem: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 20,
  },
  statValue: {
    ...typography.h3,
    color: colors.primary.main,
    marginBottom: spacing.xs,
  },
  statLabel: {
    ...typography.body2,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  weeklyStatsCard: {
    margin: spacing.screenPadding,
  },
  weeklyChart: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 150,
  },
  dayColumn: {
    alignItems: 'center',
  },
  barContainer: {
    height: 100,
    justifyContent: 'flex-end',
    marginBottom: 10,
  },
  bar: {
    width: 30,
    borderRadius: 15,
    minHeight: 20,
  },
  dayLabel: {
    ...typography.caption,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
  },
  dayValue: {
    ...typography.overline,
    color: colors.text.secondary,
  },
  achievementsCard: {
    margin: spacing.screenPadding,
  },
  achievementsList: {
    gap: 15,
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
  },
  achievementIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    ...typography.body1,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  achievementDescription: {
    ...typography.body2,
    color: colors.text.secondary,
  },
  goalsCard: {
    margin: spacing.screenPadding,
    marginBottom: spacing.xl,
  },
  goalsList: {
    gap: 15,
  },
  goalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
  },
  goalIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  goalContent: {
    flex: 1,
  },
  goalTitle: {
    ...typography.body1,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  goalDescription: {
    ...typography.body2,
    color: colors.text.secondary,
    marginBottom: spacing.sm,
  },
  goalProgress: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  goalProgressBar: {
    flex: 1,
    height: 8,
    backgroundColor: colors.surface,
    borderRadius: 4,
    marginRight: spacing.sm,
    overflow: 'hidden',
  },
  goalProgressFill: {
    height: '100%',
    backgroundColor: colors.primary.main,
    borderRadius: 4,
  },
  goalProgressText: {
    ...typography.caption,
    color: colors.text.secondary,
    fontWeight: '600',
  },
});
