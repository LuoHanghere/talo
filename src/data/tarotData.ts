import { TarotCard } from '../store/useTarotStore';

export const MAJOR_ARCANA = [
  { id: '00', name: '愚者', nameEn: 'The Fool', imageUrl: '/tarot/00.png' },
  { id: '01', name: '魔术师', nameEn: 'The Magician', imageUrl: '/tarot/01.png' },
  { id: '02', name: '女祭司', nameEn: 'The High Priestess', imageUrl: '/tarot/02.png' },
  { id: '03', name: '皇后', nameEn: 'The Empress', imageUrl: '/tarot/03.png' },
  { id: '04', name: '皇帝', nameEn: 'The Emperor', imageUrl: '/tarot/04.png' },
  { id: '05', name: '教皇', nameEn: 'The Hierophant', imageUrl: '/tarot/05.png' },
  { id: '06', name: '恋人', nameEn: 'The Lovers', imageUrl: '/tarot/06.png' },
  { id: '07', name: '战车', nameEn: 'The Chariot', imageUrl: '/tarot/07.png' },
  { id: '08', name: '力量', nameEn: 'Strength', imageUrl: '/tarot/08.png' },
  { id: '09', name: '隐者', nameEn: 'The Hermit', imageUrl: '/tarot/09.png' },
  { id: '10', name: '命运之轮', nameEn: 'Wheel of Fortune', imageUrl: '/tarot/10.png' },
  { id: '11', name: '正义', nameEn: 'Justice', imageUrl: '/tarot/11.png' },
  { id: '12', name: '倒吊人', nameEn: 'The Hanged Man', imageUrl: '/tarot/12.png' },
  { id: '13', name: '死神', nameEn: 'Death', imageUrl: '/tarot/13.png' },
  { id: '14', name: '节制', nameEn: 'Temperance', imageUrl: '/tarot/14.png' },
  { id: '15', name: '恶魔', nameEn: 'The Devil', imageUrl: '/tarot/15.png' }, 
  { id: '16', name: '高塔', nameEn: 'The Tower', imageUrl: '/tarot/16.png' },
  { id: '17', name: '星星', nameEn: 'The Star', imageUrl: '/tarot/17.png' },
  { id: '18', name: '月亮', nameEn: 'The Moon', imageUrl: '/tarot/18.png' },
  { id: '19', name: '太阳', nameEn: 'The Sun', imageUrl: '/tarot/19.png' },
  { id: '20', name: '审判', nameEn: 'Judgement', imageUrl: '/tarot/20.png' },
  { id: '21', name: '世界', nameEn: 'The World', imageUrl: '/tarot/21.png' }
];

// Helper to get 3 random cards with random orientations
export const getRandomCards = (count: number = 3): TarotCard[] => {
  const shuffled = [...MAJOR_ARCANA].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count).map(card => ({
    ...card,
    // 随机决定是否逆位 (50% 概率)
    isReversed: Math.random() > 0.5
  }));
};
