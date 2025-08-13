import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { colors, typography, spacing } from '../theme';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  icon?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  icon,
  style,
  textStyle,
}) => {
  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: spacing.buttonRadius,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
    };

    // 크기별 스타일
    switch (size) {
      case 'small':
        baseStyle.paddingHorizontal = spacing.buttonPadding;
        baseStyle.paddingVertical = spacing.sm;
        baseStyle.minHeight = 36;
        break;
      case 'medium':
        baseStyle.paddingHorizontal = spacing.buttonPadding;
        baseStyle.paddingVertical = spacing.buttonPadding;
        baseStyle.minHeight = spacing.buttonHeight;
        break;
      case 'large':
        baseStyle.paddingHorizontal = spacing.lg;
        baseStyle.paddingVertical = spacing.buttonPadding;
        baseStyle.minHeight = 56;
        break;
    }

    // 변형별 스타일
    switch (variant) {
      case 'primary':
        baseStyle.backgroundColor = colors.primary.main;
        baseStyle.borderWidth = 0;
        break;
      case 'secondary':
        baseStyle.backgroundColor = colors.secondary.main;
        baseStyle.borderWidth = 0;
        break;
      case 'accent':
        baseStyle.backgroundColor = colors.accent.main;
        baseStyle.borderWidth = 0;
        break;
      case 'outline':
        baseStyle.backgroundColor = 'transparent';
        baseStyle.borderWidth = 2;
        baseStyle.borderColor = colors.primary.main;
        break;
      case 'ghost':
        baseStyle.backgroundColor = 'transparent';
        baseStyle.borderWidth = 0;
        break;
    }

    // 비활성화 상태
    if (disabled) {
      baseStyle.backgroundColor = colors.text.disabled;
      baseStyle.opacity = 0.6;
    }

    return baseStyle;
  };

  const getTextStyle = (): TextStyle => {
    const baseTextStyle: TextStyle = {
      ...typography.button,
      color: colors.text.contrast,
    };

    // 변형별 텍스트 색상
    switch (variant) {
      case 'outline':
        baseTextStyle.color = colors.primary.main;
        break;
      case 'ghost':
        baseTextStyle.color = colors.primary.main;
        break;
    }

    // 비활성화 상태
    if (disabled) {
      baseTextStyle.color = colors.text.disabled;
    }

    return baseTextStyle;
  };

  return (
    <TouchableOpacity
      style={[getButtonStyle(), style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'outline' || variant === 'ghost' ? colors.primary.main : colors.text.contrast}
        />
      ) : (
        <>
          {icon && <Text style={styles.iconText}>{icon}</Text>}
          <Text style={[getTextStyle(), textStyle]}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  iconText: {
    fontSize: 20,
    marginRight: spacing.xs,
  },
});

export default CustomButton;
