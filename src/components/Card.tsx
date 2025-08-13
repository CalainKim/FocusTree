import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { colors, spacing } from '../theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'small' | 'medium' | 'large';
}

const Card: React.FC<CardProps> = ({
  children,
  style,
  variant = 'default',
  padding = 'medium',
}) => {
  const getCardStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      backgroundColor: colors.card,
      borderRadius: spacing.cardRadius,
      overflow: 'hidden',
    };

    // 변형별 스타일
    switch (variant) {
      case 'elevated':
        baseStyle.backgroundColor = colors.card;
        Object.assign(baseStyle, spacing.shadow.medium);
        break;
      case 'outlined':
        baseStyle.backgroundColor = colors.card;
        baseStyle.borderWidth = 1;
        baseStyle.borderColor = colors.divider;
        break;
      default:
        baseStyle.backgroundColor = colors.card;
        Object.assign(baseStyle, spacing.shadow.small);
        break;
    }

    // 패딩 설정
    switch (padding) {
      case 'small':
        baseStyle.padding = spacing.sm;
        break;
      case 'medium':
        baseStyle.padding = spacing.cardPadding;
        break;
      case 'large':
        baseStyle.padding = spacing.lg;
        break;
    }

    return baseStyle;
  };

  return <View style={[getCardStyle(), style]}>{children}</View>;
};

export default Card;
