import { create } from 'zustand';

export type Step = 'topic' | 'draw' | 'flip' | 'result';

export interface TarotCard {
  id: string;
  name: string;
  nameEn: string;
  imageUrl: string;
  isReversed: boolean;
}

interface TarotStore {
  step: Step;
  topic: string | null;
  selectedCards: TarotCard[];
  reading: string | null;
  isLoadingReading: boolean;
  setTopic: (topic: string) => void;
  addCard: (card: TarotCard) => void;
  removeCard: (id: string) => void;
  goToStep: (step: Step) => void;
  setReading: (reading: string) => void;
  setIsLoadingReading: (loading: boolean) => void;
  reset: () => void;
}

export const useTarotStore = create<TarotStore>((set) => ({
  step: 'topic',
  topic: null,
  selectedCards: [],
  reading: null,
  isLoadingReading: false,
  setTopic: (topic) => set({ topic, step: 'draw' }),
  addCard: (card) => set((state) => {
    if (state.selectedCards.length >= 3) return state;
    const newCards = [...state.selectedCards, card];
    if (newCards.length === 3) {
      // 延迟一秒自动跳转到翻牌阶段，体验更流畅
      setTimeout(() => {
        useTarotStore.getState().goToStep('flip');
      }, 1500);
    }
    return { selectedCards: newCards };
  }),
  removeCard: (id) => set((state) => ({
    selectedCards: state.selectedCards.filter(c => c.id !== id)
  })),
  goToStep: (step) => set({ step }),
  setReading: (reading) => set({ reading }),
  setIsLoadingReading: (isLoadingReading) => set({ isLoadingReading }),
  reset: () => set({ step: 'topic', topic: null, selectedCards: [], reading: null, isLoadingReading: false })
}));
