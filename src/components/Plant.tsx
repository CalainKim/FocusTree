import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
  Easing,
} from 'react-native';
import { usePlantStore } from '../store/plantStore';
import { colors, typography, spacing } from '../theme';
import CustomButton from './CustomButton';
import Card from './Card';

const { width } = Dimensions.get('window');

export const Plant: React.FC = () => {
  const { currentPlant, createPlant, waterPlant, evolvePlant } = usePlantStore();

  // 애니메이션 값들 (안전하게 초기화)
  const plantScaleAnim = React.useRef(new Animated.Value(1)).current;
  const plantRotateAnim = React.useRef(new Animated.Value(0)).current;
  const progressAnim = React.useRef(new Animated.Value(0)).current;
  const sparkleAnim = React.useRef(new Animated.Value(0)).current;

  // 애니메이션 값들이 제대로 초기화되었는지 확인
  React.useEffect(() => {
    console.log('애니메이션 값 초기화 확인:', {
      plantScaleAnim: 'initialized',
      plantRotateAnim: 'initialized',
      sparkleAnim: 'initialized'
    });
  }, []);

  // 화분이 없으면 생성
  React.useEffect(() => {
    console.log('Plant useEffect 실행, currentPlant:', currentPlant);
    if (!currentPlant) {
      console.log('화분 생성 시도...');
      createPlant('user123'); // 임시 사용자 ID
    }
  }, [currentPlant, createPlant]);

  if (!currentPlant) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>화분을 생성 중...</Text>
        <CustomButton
          title="수동으로 화분 생성"
          onPress={() => createPlant('user123')}
          variant="outline"
          size="medium"
          style={{ marginTop: spacing.md }}
        />
      </View>
    );
  }

  // 성장 단계별 이모지와 설명
  const getPlantDisplay = (type: string) => {
    switch (type) {
      case 'seed':
        return { emoji: '🌱', name: '새싹', description: '작은 새싹이 자라고 있어요!' };
      case 'sprout':
        return { emoji: '🌿', name: '잎새', description: '잎이 자라기 시작했어요!' };
      case 'plant':
        return { emoji: '🪴', name: '식물', description: '푸른 식물이 자라고 있어요!' };
      case 'tree':
        return { emoji: '🌳', name: '나무', description: '큰 나무가 되었어요!' };
      case 'flower':
        return { emoji: '🌸', name: '꽃', description: '아름다운 꽃이 피었어요!' };
      default:
        return { emoji: '🌱', name: '새싹', description: '새싹이 자라고 있어요!' };
    }
  };

  const plantInfo = getPlantDisplay(currentPlant.type);
  const progressPercentage = (currentPlant.experience / currentPlant.maxExperience) * 100;

  // 애니메이션 효과들
  const startPlantAnimation = () => {
    Animated.sequence([
      Animated.timing(plantScaleAnim, {
        toValue: 1.1,
        duration: 300,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(plantScaleAnim, {
        toValue: 1,
        duration: 300,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  };

  const startWateringAnimation = () => {
    // 물주기 시 반짝이는 효과
    Animated.sequence([
      Animated.timing(sparkleAnim, {
        toValue: 1,
        duration: 200,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(sparkleAnim, {
        toValue: 0,
        duration: 200,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();

    // 화분이 살짝 흔들리는 효과 (더 부드럽게)
    Animated.sequence([
      Animated.timing(plantRotateAnim, {
        toValue: 3,
        duration: 150,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(plantRotateAnim, {
        toValue: -3,
        duration: 150,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(plantRotateAnim, {
        toValue: 0,
        duration: 150,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  };

  const startEvolutionAnimation = () => {
    // 진화 시 더 큰 스케일 효과
    Animated.sequence([
      Animated.timing(plantScaleAnim, {
        toValue: 1.3,
        duration: 500,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(plantScaleAnim, {
        toValue: 1,
        duration: 500,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  };

  // 물주기 핸들러
  const handleWaterPlant = () => {
    waterPlant();
    startWateringAnimation();
  };

  // 진화 핸들러
  const handleEvolvePlant = () => {
    evolvePlant();
    startEvolutionAnimation();
  };

  return (
    <View style={styles.container}>
      {/* 디버깅 정보 */}
      <Card variant="outlined" padding="small" style={styles.debugInfo}>
        <Text style={styles.debugText}>
          Debug: Plant Type: {currentPlant.type}, Level: {currentPlant.level}
        </Text>
      </Card>

      {/* 화분 표시 */}
      <Card variant="elevated" padding="large" style={styles.plantContainer}>
        <View style={styles.plantDisplay}>
          {/* 반짝이는 효과 */}
          <Animated.View
            style={[
              styles.sparkleEffect,
              {
                opacity: sparkleAnim,
                transform: [{ scale: sparkleAnim }],
              },
            ]}
          >
            <Text style={styles.sparkleText}>✨</Text>
          </Animated.View>
          
                     {/* 화분 이모지 */}
           <Animated.Text
             style={[
               styles.plantEmoji,
               {
                 transform: [
                   { scale: plantScaleAnim },
                   { rotate: plantRotateAnim.interpolate({
                     inputRange: [-5, 0, 5],
                     outputRange: ['-5deg', '0deg', '5deg']
                   }) },
                 ],
               },
             ]}
           >
             {plantInfo.emoji}
           </Animated.Text>
          
          <Text style={styles.plantName}>{plantInfo.name}</Text>
          <Text style={styles.plantDescription}>{plantInfo.description}</Text>
        </View>
      </Card>

      {/* 레벨 정보 */}
      <Card variant="elevated" padding="medium" style={styles.levelInfo}>
        <Text style={styles.levelText}>레벨 {currentPlant.level}</Text>
        <Text style={styles.experienceText}>
          경험치: {currentPlant.experience} / {currentPlant.maxExperience}
        </Text>
      </Card>

      {/* 경험치 바 */}
      <Card variant="elevated" padding="medium" style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${progressPercentage}%` },
            ]}
          />
        </View>
        <Text style={styles.progressText}>{Math.round(progressPercentage)}%</Text>
      </Card>

      {/* 액션 버튼들 */}
      <View style={styles.actions}>
        <CustomButton
          title="💧 물주기"
          onPress={handleWaterPlant}
          variant="primary"
          size="medium"
          style={styles.actionButton}
        />
        
        {currentPlant.level < 5 && (
          <CustomButton
            title="✨ 진화"
            onPress={handleEvolvePlant}
            variant="accent"
            size="medium"
            style={styles.actionButton}
          />
        )}
      </View>

      {/* 마지막 물 준 시간 */}
      <Card variant="outlined" padding="medium" style={styles.lastWatered}>
        <Text style={styles.lastWateredText}>
          마지막 물 준 시간: {currentPlant.lastWatered.toLocaleString()}
        </Text>
      </Card>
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
  loadingText: {
    ...typography.body1,
    color: colors.text.secondary,
  },
  plantContainer: {
    alignItems: 'center',
    marginBottom: spacing.xl,
    minWidth: 300,
  },
  plantDisplay: {
    alignItems: 'center',
    position: 'relative',
  },
  sparkleEffect: {
    position: 'absolute',
    top: -20,
    right: -20,
    zIndex: 1,
  },
  sparkleText: {
    fontSize: 32,
    color: colors.accent.main,
  },
  plantEmoji: {
    fontSize: 120,
    marginBottom: spacing.md,
  },
  plantName: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  plantDescription: {
    ...typography.body1,
    color: colors.text.secondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  levelInfo: {
    alignItems: 'center',
    marginBottom: spacing.lg,
    minWidth: 250,
  },
  levelText: {
    ...typography.h4,
    color: colors.primary.main,
    marginBottom: spacing.xs,
  },
  experienceText: {
    ...typography.body1,
    color: colors.text.secondary,
  },
  progressContainer: {
    width: '100%',
    marginBottom: spacing.lg,
    minWidth: 250,
  },
  progressBar: {
    width: '100%',
    height: 20,
    backgroundColor: colors.surface,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary.main,
    borderRadius: 10,
  },
  progressText: {
    textAlign: 'center',
    ...typography.body2,
    color: colors.text.secondary,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  actionButton: {
    minWidth: 100,
  },
  lastWatered: {
    minWidth: 250,
  },
  lastWateredText: {
    ...typography.body2,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  debugInfo: {
    marginBottom: spacing.md,
    minWidth: 300,
  },
  debugText: {
    ...typography.caption,
    color: colors.text.hint,
    textAlign: 'center',
  },
});
