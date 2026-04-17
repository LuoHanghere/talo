import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTarotStore } from '../../store/useTarotStore';
import { TarotCard } from './TarotCard';

export const ResultReading: React.FC = () => {
  const { topic, selectedCards, reading, reset } = useTarotStore();
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (!reading) return;
    
    let currentIndex = 0;
    const intervalId = setInterval(() => {
      if (currentIndex >= reading.length) {
        clearInterval(intervalId);
        setIsTyping(false);
        return;
      }
      
      const char = reading[currentIndex];
      setDisplayedText(prev => prev + char);
      currentIndex++;
    }, 50); // 打字机效果速度
    
    return () => clearInterval(intervalId);
  }, [reading]);

  return (
    <div className="min-h-screen px-6 md:px-10 py-14 md:py-16 relative z-10 w-full overflow-y-auto scrollbar-hide">
      <motion.div 
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="mx-auto w-full max-w-6xl"
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.28em] text-white/45">ORACLE</p>
            <h2 className="mt-3 font-[family-name:var(--serif)] text-4xl md:text-6xl tracking-wide text-[color:var(--gold)] drop-shadow-[0_18px_44px_rgba(0,0,0,0.7)]">
              {topic}神谕
            </h2>
            <p className="mt-4 text-white/60 max-w-xl leading-relaxed">
              让文字慢慢落下，像光穿过尘埃。你看到的，不只是答案，也是你正在形成的选择。
            </p>
          </div>
          <div className="text-xs tracking-[0.22em] text-white/45">
            THREE CARDS • ONE READING
          </div>
        </div>
      </motion.div>

      <div className="mx-auto w-full max-w-7xl mt-10 md:mt-12 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-start">
        <div className="relative">
          <div className="absolute -inset-6 rounded-[28px] shimmer-border opacity-30 blur-xl"></div>
          <div className="relative rounded-[28px] border border-white/10 bg-[rgba(255,255,255,0.04)] backdrop-blur-xl p-7 md:p-8 overflow-hidden">
            <div className="flex items-center justify-between">
              <p className="text-sm text-white/75">牌面</p>
              <p className="text-[10px] tracking-[0.22em] text-white/45">PAST • PRESENT • FUTURE</p>
            </div>
            <div className="mt-8 flex flex-col xl:flex-row gap-7 xl:gap-6 justify-between">
              {selectedCards.map((card, idx) => (
                <motion.div
                  key={card.id + idx}
                  initial={{ opacity: 0, scale: 0.94, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center group"
                >
                  <div className="relative">
                    {/* 将此处 size="large" 改为 size="xlarge" 如果你想自己加更大尺寸，或通过传 className 强行放大 */}
                    <TarotCard card={card} isFlipped={true} size="large" interactive={true} className="xl:w-40 xl:h-64" />
                  </div>
                  <div className="mt-5 text-center">
                    <p className="text-white/45 font-[family-name:var(--serif)] text-[10px] tracking-[0.28em] uppercase mb-1">
                      {idx === 0 ? 'PAST' : idx === 1 ? 'PRESENT' : 'FUTURE'}
                    </p>
                    <h3 className="text-white/90 font-[family-name:var(--serif)] text-lg md:text-xl tracking-wide">
                      {card.name}
                    </h3>
                    <p className={`mt-1 text-[10px] tracking-[0.24em] ${card.isReversed ? 'text-rose-300/85' : 'text-emerald-300/80'}`}>
                      {card.isReversed ? 'REVERSED' : 'UPRIGHT'}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[28px] border border-white/10 bg-[rgba(255,255,255,0.04)] backdrop-blur-xl overflow-hidden"
        >
          <div className="absolute inset-0 pointer-events-none opacity-60">
            <div className="absolute -inset-6 shimmer-border blur-2xl opacity-40"></div>
            <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_25%_0%,rgba(246,215,139,0.16)_0%,rgba(0,0,0,0)_55%),radial-gradient(85%_70%_at_95%_30%,rgba(124,58,237,0.14)_0%,rgba(0,0,0,0)_58%)]"></div>
          </div>

          <div className="relative px-7 py-6 md:px-10 md:py-9 border-b border-white/10">
            <p className="text-sm text-white/75">解读</p>
            <p className="mt-1 text-[10px] tracking-[0.22em] text-white/45">GENERATED READING</p>
          </div>
          
          <div className="relative px-7 py-8 md:px-10 md:py-10">
            <div className="font-[family-name:var(--sans)] text-base md:text-lg leading-loose text-white/90 min-h-[260px] space-y-6">
              {displayedText.split('\n').map((paragraph, idx) => {
                if (!paragraph.trim()) return null;
                // 如果这段是被加粗的大标题，比如包含「总体概览」
                const isTitle = paragraph.includes('总体概览') || paragraph.includes('过去') || paragraph.includes('现在') || paragraph.includes('未来') || paragraph.includes('建议');
                
                if (isTitle) {
                  return (
                    <h3 key={idx} className="font-[family-name:var(--serif)] text-2xl md:text-3xl text-[color:var(--gold)] mt-8 mb-4 drop-shadow-[0_4px_12px_rgba(246,215,139,0.3)]">
                      {paragraph.replace(/\*/g, '')}
                    </h3>
                  );
                }
                return (
                  <p key={idx} className="mb-6">{paragraph.replace(/\*/g, '')}</p>
                );
              })}
              {isTyping && (
                <span className="inline-block w-2 h-5 ml-1 bg-[color:var(--gold)] animate-pulse"></span>
              )}
            </div>
            
            {!isTyping && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="mt-10 flex justify-center"
              >
                <button
                  onClick={reset}
                  className="px-8 py-3 rounded-full bg-black/20 border border-[color:var(--hairline)] text-[color:var(--gold)] font-[family-name:var(--serif)] tracking-[0.22em] hover:bg-white/5 hover:border-[rgba(246,215,139,0.38)] hover:shadow-[0_0_34px_rgba(246,215,139,0.18)] transition-all duration-300 focus:outline-none"
                >
                  再次询问命运
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
