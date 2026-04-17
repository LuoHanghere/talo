import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTarotStore } from '../../store/useTarotStore';
import { TarotCard } from './TarotCard';
import { getTarotReading } from '../../services/llmService';

export const CardFlipping: React.FC = () => {
  const { topic, selectedCards, setReading, setIsLoadingReading, goToStep } = useTarotStore();
  const [flippedIndices, setFlippedIndices] = useState<Set<number>>(new Set());
  const [readingStarted, setReadingStarted] = useState(false);

  useEffect(() => {
    // 依次翻开卡牌
    const timers = selectedCards.map((_, idx) => {
      return setTimeout(() => {
        setFlippedIndices(prev => new Set(prev).add(idx));
      }, 1000 + idx * 800);
    });

    // 翻牌完成后开始请求LLM
    const fetchTimer = setTimeout(async () => {
      setReadingStarted(true);
      setIsLoadingReading(true);
      
      try {
        const result = await getTarotReading({ topic: topic || '未知', cards: selectedCards });
        setReading(result);
        
        // 稍微停留展示翻开的牌，然后进入结果页
        setTimeout(() => {
          goToStep('result');
          setIsLoadingReading(false);
        }, 2000);

      } catch (error) {
        console.error('LLM 请求失败:', error);
        setReading(`LLM 请求失败：${error instanceof Error ? error.message : String(error)}`);
        goToStep('result');
        setIsLoadingReading(false);
      }
    }, 1000 + selectedCards.length * 800 + 1000);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(fetchTimer);
    };
  }, [topic, selectedCards, setReading, setIsLoadingReading, goToStep]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 md:px-10 py-14 md:py-16 relative z-10 w-full overflow-hidden">
      <motion.div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4 }}
      >
        <div className="absolute -top-48 left-1/2 -translate-x-1/2 w-[900px] h-[540px] blur-[90px] rounded-full bg-[rgba(246,215,139,0.08)]"></div>
        <div className="absolute bottom-0 left-0 right-0 h-[55vh] bg-gradient-to-t from-black/70 via-black/15 to-transparent"></div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-16 md:mb-24"
      >
        <p className="text-xs tracking-[0.28em] text-white/45">REVEAL</p>
        <h2 className="mt-4 text-4xl md:text-6xl font-[family-name:var(--serif)] text-[color:var(--gold)] tracking-wide drop-shadow-[0_18px_40px_rgba(0,0,0,0.7)]">
          命运之轮转动
        </h2>
        <p className="mt-5 text-white/65 text-base md:text-lg font-light tracking-wide h-8">
          {readingStarted ? (
            <motion.span
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-[color:var(--gold)] font-[family-name:var(--serif)]"
            >
              正在聆听星辰的指引...
            </motion.span>
          ) : (
            '揭开牌面，直面真相'
          )}
        </p>
      </motion.div>

      <motion.div
        initial={{ scale: 0.985, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.12, duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col md:flex-row gap-10 md:gap-16 lg:gap-24 items-center justify-center perspective-1000"
      >
        {selectedCards.map((card, idx) => (
          <motion.div
            key={card.id + idx}
            initial={{ y: 130, opacity: 0, rotateZ: (idx - 1) * -7, scale: 0.92 }}
            animate={{ y: 0, opacity: 1, rotateZ: 0, scale: 1 }}
            transition={{ duration: 1.05, delay: idx * 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {flippedIndices.has(idx) && (
              <motion.div
                initial={{ opacity: 1, scale: 1 }}
                animate={{ opacity: 0, scale: 1.5 }}
                transition={{ duration: 1 }}
                className="absolute -inset-6 bg-[rgba(246,215,139,0.7)] rounded-[28px] blur-2xl z-0"
              />
            )}
            
            <div className="relative z-10">
              <TarotCard
                card={card}
                isFlipped={flippedIndices.has(idx)}
                size="large"
                interactive={false}
              />
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: flippedIndices.has(idx) ? 1 : 0 }}
                transition={{ delay: 0.5 }}
                className="absolute -bottom-12 left-0 right-0 text-center"
              >
                <p className="text-white/50 font-[family-name:var(--serif)] text-xs tracking-[0.28em] uppercase">
                  {idx === 0 ? 'PAST' : idx === 1 ? 'PRESENT' : 'FUTURE'}
                </p>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};
