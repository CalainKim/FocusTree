import { create } from 'zustand';
import { PomodoroSession, TimerSettings } from '../types';

interface TimerState {
  // 현재 상태
  isRunning: boolean;
  isPaused: boolean;
  currentTime: number; // 남은 시간 (초)
  currentSession: PomodoroSession | null;
  
  // 설정
  settings: TimerSettings;
  
  // 세션 통계
  completedSessions: number;
  totalFocusTime: number;
  
  // 액션들
  startTimer: (duration: number, type: 'focus' | 'break') => void;
  pauseTimer: () => void;
  resumeTimer: () => void;
  stopTimer: () => void;
  resetTimer: () => void;
  updateSettings: (newSettings: Partial<TimerSettings>) => void;
  completeSession: () => void;
}

const defaultSettings: TimerSettings = {
  focusDuration: 25,
  breakDuration: 5,
  longBreakDuration: 15,
  longBreakInterval: 4,
  todayGoalDuration: 240, // 기본 4시간 (240분)
  autoStartBreaks: false,
  autoStartPomodoros: false,
  soundEnabled: true,
  vibrationEnabled: true,
};

export const useTimerStore = create<TimerState>((set, get) => ({
  // 초기 상태
  isRunning: false,
  isPaused: false,
  currentTime: 0,
  currentSession: null,
  settings: defaultSettings,
  completedSessions: 0,
  totalFocusTime: 0,
  
  // 타이머 시작
  startTimer: (duration: number, type: 'focus' | 'break') => {
    const session: PomodoroSession = {
      id: Date.now().toString(),
      type,
      duration,
      startTime: new Date(),
      completed: false,
    };
    
    set({
      isRunning: true,
      isPaused: false,
      currentTime: duration * 60, // 분을 초로 변환
      currentSession: session,
    });
  },
  
  // 타이머 일시정지
  pauseTimer: () => {
    set({ isPaused: true });
  },
  
  // 타이머 재개
  resumeTimer: () => {
    set({ isPaused: false });
  },
  
  // 타이머 정지
  stopTimer: () => {
    set({
      isRunning: false,
      isPaused: false,
      currentTime: 0,
      currentSession: null,
    });
  },
  
  // 타이머 리셋
  resetTimer: () => {
    const { currentSession } = get();
    if (currentSession) {
      set({
        currentTime: currentSession.duration * 60,
        isPaused: false,
      });
    }
  },
  
  // 설정 업데이트
  updateSettings: (newSettings: Partial<TimerSettings>) => {
    set((state) => ({
      settings: { ...state.settings, ...newSettings },
    }));
  },
  
  // 세션 완료
  completeSession: () => {
    const { currentSession, totalFocusTime } = get();
    if (currentSession && currentSession.type === 'focus') {
      set({
        completedSessions: get().completedSessions + 1,
        totalFocusTime: totalFocusTime + currentSession.duration,
        currentSession: {
          ...currentSession,
          completed: true,
          endTime: new Date(),
        },
      });
    }
  },
}));
