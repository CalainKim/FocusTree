import { create } from 'zustand';
import { Plant } from '../types';

interface PlantState {
  // 현재 화분/나무 상태
  currentPlant: Plant | null;
  
  // 성장 단계별 설정
  growthStages: {
    seed: { level: 1; maxExp: 100; type: 'seed' };
    sprout: { level: 2; maxExp: 250; type: 'sprout' };
    plant: { level: 3; maxExp: 500; type: 'plant' };
    tree: { level: 4; maxExp: 1000; type: 'tree' };
    flower: { level: 5; maxExp: 2000; type: 'flower' };
  };
  
  // 액션들
  createPlant: (userId: string) => void;
  addExperience: (amount: number) => void;
  waterPlant: () => void;
  evolvePlant: () => void;
  resetPlant: () => void;
}

const createInitialPlant = (userId: string): Plant => ({
  id: Date.now().toString(),
  userId,
  type: 'seed',
  level: 1,
  experience: 0,
  maxExperience: 100,
  lastWatered: new Date(),
  createdAt: new Date(),
});

export const usePlantStore = create<PlantState>((set, get) => ({
  currentPlant: null,
  
  growthStages: {
    seed: { level: 1, maxExp: 100, type: 'seed' },
    sprout: { level: 2, maxExp: 250, type: 'sprout' },
    plant: { level: 3, maxExp: 500, type: 'plant' },
    tree: { level: 4, maxExp: 1000, type: 'tree' },
    flower: { level: 5, maxExp: 2000, type: 'flower' },
  },
  
  // 새 화분 생성
  createPlant: (userId: string) => {
    const plant = createInitialPlant(userId);
    set({ currentPlant: plant });
  },
  
  // 경험치 추가
  addExperience: (amount: number) => {
    const { currentPlant, growthStages } = get();
    if (!currentPlant) return;
    
    let newExp = currentPlant.experience + amount;
    let newLevel = currentPlant.level;
    let newType = currentPlant.type;
    let newMaxExp = currentPlant.maxExperience;
    
    // 레벨업 체크
    if (newExp >= currentPlant.maxExperience) {
      newLevel = Math.min(newLevel + 1, 5);
      
      // 성장 단계 결정
      if (newLevel === 2) {
        newType = 'sprout';
        newMaxExp = growthStages.sprout.maxExp;
      } else if (newLevel === 3) {
        newType = 'plant';
        newMaxExp = growthStages.plant.maxExp;
      } else if (newLevel === 4) {
        newType = 'tree';
        newMaxExp = growthStages.tree.maxExp;
      } else if (newLevel === 5) {
        newType = 'flower';
        newMaxExp = growthStages.flower.maxExp;
      }
      
      // 남은 경험치를 다음 레벨로
      newExp = newExp - currentPlant.maxExperience;
    }
    
    set({
      currentPlant: {
        ...currentPlant,
        level: newLevel,
        type: newType,
        experience: newExp,
        maxExperience: newMaxExp,
      },
    });
  },
  
  // 화분에 물주기
  waterPlant: () => {
    const { currentPlant } = get();
    if (currentPlant) {
      set({
        currentPlant: {
          ...currentPlant,
          lastWatered: new Date(),
        },
      });
    }
  },
  
  // 화분 진화 (특별 이벤트)
  evolvePlant: () => {
    const { currentPlant, growthStages } = get();
    if (currentPlant && currentPlant.level < 5) {
      const newLevel = currentPlant.level + 1;
      let newType = currentPlant.type;
      
      if (newLevel === 2) newType = 'sprout';
      else if (newLevel === 3) newType = 'plant';
      else if (newLevel === 4) newType = 'tree';
      else if (newLevel === 5) newType = 'flower';
      
      set({
        currentPlant: {
          ...currentPlant,
          level: newLevel,
          type: newType,
          experience: 0,
          maxExperience: growthStages[newType as keyof typeof growthStages]?.maxExp || 100,
        },
      });
    }
  },
  
  // 화분 리셋
  resetPlant: () => {
    const { currentPlant } = get();
    if (currentPlant) {
      const resetPlant = createInitialPlant(currentPlant.userId);
      set({ currentPlant: resetPlant });
    }
  },
}));
