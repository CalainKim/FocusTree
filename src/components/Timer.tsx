import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Alert,
  Animated,
  Easing,
} from 'react-native';
import { useTimerStore } from '../store/timerStore';
import { usePlantStore } from '../store/plantStore';
import { colors, typography, spacing } from '../theme';
import CustomButton from './CustomButton';
import Card from './Card';

const { width } = Dimensions.get('window');

export const Timer: React.FC = () => {
  const {
    isRunning,
    isPaused,
    currentTime,
    currentSession,
    settings,
    startTimer,
    pauseTimer,
    resumeTimer,
    stopTimer,
    resetTimer,
    completeSession,
  } = useTimerStore();

  const { addExperience } = usePlantStore();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  
  // 애니메이션 값들
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // 시간 포맷팅
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // 애니메이션 효과들
  const startPulseAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const startProgressAnimation = () => {
    const totalSeconds = (currentSession?.duration || settings.focusDuration) * 60;
    const remainingSeconds = currentTime;
    const progress = (totalSeconds - remainingSeconds) / totalSeconds;
    
    Animated.timing(progressAnim, {
      toValue: progress,
      duration: 300,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  };

  // 프로그레스 값 계산
  const getProgressValue = () => {
    const totalSeconds = (currentSession?.duration || settings.focusDuration) * 60;
    const remainingSeconds = currentTime;
    return (totalSeconds - remainingSeconds) / totalSeconds;
  };

  const startScaleAnimation = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.2,
        duration: 200,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 200,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  };

  // 타이머 시작
  const handleStart = () => {
    if (!currentSession) {
      startTimer(settings.focusDuration, 'focus');
      startPulseAnimation();
      startScaleAnimation();
    } else if (isPaused) {
      resumeTimer();
      startPulseAnimation();
    }
  };

  // 타이머 일시정지/재개
  const handlePauseResume = () => {
    if (isPaused) {
      resumeTimer();
    } else {
      pauseTimer();
    }
  };

  // 타이머 정지
  const handleStop = () => {
    Alert.alert(
      '타이머 정지',
      '진행 중인 세션을 정지하시겠습니까?',
      [
        { text: '취소', style: 'cancel' },
        { text: '정지', onPress: stopTimer },
      ]
    );
  };

  // 타이머 리셋
  const handleReset = () => {
    resetTimer();
  };

  // 타이머 로직
  useEffect(() => {
    if (isRunning && !isPaused && currentTime > 0) {
      intervalRef.current = setInterval(() => {
        const newTime = currentTime - 1;
        if (newTime <= 0) {
          // 세션 완료
          completeSession();
          addExperience(25); // 25분 세션 완료 시 25 경험치
          startScaleAnimation(); // 완료 시 축하 애니메이션
          Alert.alert(
            '세션 완료! 🎉',
            '집중 세션이 완료되었습니다. 화분이 성장했어요!',
            [
              {
                text: '휴식 시작',
                onPress: () => startTimer(settings.breakDuration, 'break'),
              },
              {
                text: '다음 집중',
                onPress: () => startTimer(settings.focusDuration, 'focus'),
              },
            ]
          );
        } else {
          useTimerStore.setState({ currentTime: newTime });
          startProgressAnimation(); // 프로그레스 업데이트
        }
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, isPaused, currentTime, settings, completeSession, addExperience, startTimer, startProgressAnimation, startScaleAnimation]);

  return (
    <View style={styles.container}>
      {/* 타이머 표시 */}
      <View style={styles.timerDisplay}>
        {/* 원형 프로그레스 바 */}
        <View style={styles.progressContainer}>
          <View style={styles.progressCircle}>
            {/* 배경 원 */}
            <View style={styles.progressBackground} />
            
            {/* 진행률 원 */}
            <Animated.View
              style={[
                styles.progressFill,
                {
                  transform: [
                    { rotate: `${getProgressValue() * 360 - 90}deg` },
                    { scale: scaleAnim },
                  ],
                },
              ]}
            />
            
            {/* 타이머 중앙 */}
            <View style={styles.timerCenter}>
              <Animated.Text
                style={[
                  styles.timerText,
                  {
                    transform: [{ scale: pulseAnim }],
                  },
                ]}
              >
                {formatTime(currentTime)}
              </Animated.Text>
              <Text style={styles.sessionType}>
                {currentSession?.type === 'focus' ? '집중 시간' : '휴식 시간'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* 컨트롤 버튼들 */}
      <View style={styles.controls}>
        {!isRunning ? (
          <CustomButton
            title="시작"
            onPress={handleStart}
            variant="primary"
            size="large"
            style={styles.startButton}
          />
        ) : (
          <>
            <CustomButton
              title={isPaused ? '재개' : '일시정지'}
              onPress={handlePauseResume}
              variant="secondary"
              size="medium"
              style={styles.controlButton}
            />
            
            <CustomButton
              title="정지"
              onPress={handleStop}
              variant="outline"
              size="medium"
              style={styles.controlButton}
            />
            
            <CustomButton
              title="리셋"
              onPress={handleReset}
              variant="ghost"
              size="medium"
              style={styles.controlButton}
            />
          </>
        )}
      </View>

      {/* 세션 정보 */}
      {currentSession && (
        <Card variant="elevated" padding="large" style={styles.sessionInfo}>
          <View style={styles.sessionHeader}>
            <Text style={styles.sessionTitle}>
              {currentSession.type === 'focus' ? '🍅 집중 세션' : '☕ 휴식 세션'}
            </Text>
          </View>
          
          <View style={styles.sessionDetails}>
            <View style={styles.sessionDetailItem}>
              <Text style={styles.sessionDetailLabel}>목표 시간</Text>
              <Text style={styles.sessionDetailValue}>{currentSession.duration}분</Text>
            </View>
            
            <View style={styles.sessionDetailItem}>
              <Text style={styles.sessionDetailLabel}>시작 시간</Text>
              <Text style={styles.sessionDetailValue}>
                {currentSession.startTime.toLocaleTimeString()}
              </Text>
            </View>
            
            <View style={[styles.sessionDetailItem, { borderBottomWidth: 0 }]}>
              <Text style={styles.sessionDetailLabel}>남은 시간</Text>
              <Text style={[
                styles.sessionDetailValue,
                { color: currentTime <= 300 ? colors.error : colors.text.primary }
              ]}>
                {Math.floor(currentTime / 60)}분 {currentTime % 60}초
              </Text>
            </View>
          </View>
        </Card>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.screenPadding,
    backgroundColor: colors.background,
  },
  timerDisplay: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  progressContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressCircle: {
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    ...spacing.shadow.large,
  },
  progressBackground: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 140,
    borderWidth: 8,
    borderColor: colors.divider,
  },
  progressFill: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 140,
    borderWidth: 8,
    borderColor: colors.primary.main,
    borderTopColor: 'transparent',
    borderRightColor: 'transparent',
    transform: [{ rotate: '-90deg' }],
  },
  timerCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerText: {
    ...typography.timer,
    color: colors.primary.main,
    marginBottom: spacing.sm,
  },
  sessionType: {
    ...typography.h5,
    color: colors.text.secondary,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  startButton: {
    minWidth: 120,
  },
  controlButton: {
    marginHorizontal: spacing.xs,
  },
  sessionInfo: {
    alignItems: 'center',
    minWidth: 300,
  },
  sessionHeader: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sessionTitle: {
    ...typography.h5,
    color: colors.text.primary,
    fontWeight: '600',
  },
  sessionDetails: {
    width: '100%',
  },
  sessionDetailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  sessionDetailLabel: {
    ...typography.body2,
    color: colors.text.secondary,
  },
  sessionDetailValue: {
    ...typography.body1,
    color: colors.text.primary,
    fontWeight: '600',
  },
});
