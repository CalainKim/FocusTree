// 포모도로 세션 타입
export interface PomodoroSession {
  id: string;
  type: 'focus' | 'break';
  duration: number; // 분 단위
  startTime: Date;
  endTime?: Date;
  completed: boolean;
}

// 사용자 정보 타입
export interface User {
  id: string;
  name: string;
  email?: string;
  avatar?: string;
  totalFocusTime: number; // 총 집중 시간 (분)
  totalSessions: number; // 총 세션 수
  currentStreak: number; // 현재 연속 달성 일수
  bestStreak: number; // 최고 연속 달성 일수
  createdAt: Date;
}

// 화분/나무 성장 상태 타입
export interface Plant {
  id: string;
  userId: string;
  type: 'seed' | 'sprout' | 'plant' | 'tree' | 'flower';
  level: number;
  experience: number;
  maxExperience: number;
  lastWatered: Date;
  createdAt: Date;
}

// 통계 데이터 타입
export interface Statistics {
  userId: string;
  date: string; // YYYY-MM-DD 형식
  totalFocusTime: number;
  totalSessions: number;
  focusSessions: number;
  breakSessions: number;
  completedSessions: number;
}

// 랭킹 데이터 타입
export interface Ranking {
  userId: string;
  userName: string;
  userAvatar?: string;
  totalFocusTime: number;
  totalSessions: number;
  currentStreak: number;
  rank: number;
}

// 타이머 설정 타입
export interface TimerSettings {
  focusDuration: number; // 기본 25분
  breakDuration: number; // 기본 5분
  longBreakDuration: number; // 기본 15분
  longBreakInterval: number; // 기본 4세션마다
  todayGoalDuration: number; // 오늘의 목표 시간 (분) - 기본 240분(4시간)
  autoStartBreaks: boolean;
  autoStartPomodoros: boolean;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
}

// 알림 설정 타입
export interface NotificationSettings {
  sessionStart: boolean;
  sessionEnd: boolean;
  breakStart: boolean;
  breakEnd: boolean;
  dailyReminder: boolean;
  reminderTime?: string; // HH:MM 형식
}
