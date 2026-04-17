import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTarotStore, TarotCard as TarotCardType } from '../../store/useTarotStore';
import { getRandomCards } from '../../data/tarotData';
import { TarotCard } from './TarotCard';

export const CardDrawing: React.FC = () => {
  const { topic, addCard, selectedCards } = useTarotStore();
  const [deck, setDeck] = useState<TarotCardType[]>([]);
  const [pickedIndices, setPickedIndices] = useState<Set<number>>(new Set());

  useEffect(() => {
    // 初始化22张牌堆
    setDeck(getRandomCards(22));
  }, []);

  const handlePickCard = (index: number, card: TarotCardType) => {
    if (selectedCards.length >= 3 || pickedIndices.has(index)) return;
    
    setPickedIndices(prev => new Set(prev).add(index));
    addCard(card);
  };

  return (
    <div className="min-h-screen relative z-10 overflow-hidden">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10 py-14 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <p className="text-xs tracking-[0.28em] text-white/45">DRAWING</p>
            <h2 className="mt-3 font-[family-name:var(--serif)] text-4xl md:text-6xl tracking-wide text-white/90">
              {topic}占卜
            </h2>
            <p className="mt-4 text-white/65 leading-relaxed max-w-xl">
              将手放在心口，深呼吸三次。让第一眼落在你最想触碰的牌背上。
            </p>
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <div className="h-9 w-9 rounded-full border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-center text-[color:var(--gold)] font-[family-name:var(--serif)] text-lg shadow-[0_0_30px_rgba(246,215,139,0.18)]">
              {selectedCards.length}
            </div>
            <div className="text-xs tracking-[0.26em] text-white/55">
              / 03 SELECTED
            </div>
          </div>
        </motion.div>

        <div className="mt-10 md:mt-12 grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="absolute -inset-6 rounded-[28px] shimmer-border opacity-35 blur-xl"></div>
            <div className="relative rounded-[28px] border border-white/10 bg-[rgba(255,255,255,0.04)] backdrop-blur-xl p-7 md:p-8 overflow-hidden">
              <div className="flex items-center justify-between">
                <p className="text-sm text-white/75">你已选中的三张牌</p>
                <p className="text-[10px] tracking-[0.22em] text-white/45">PAST • PRESENT • FUTURE</p>
              </div>

              <div className="mt-7 flex items-center justify-between gap-4">
                {Array.from({ length: 3 }).map((_, slotIndex) => {
                  const slotCard = selectedCards[slotIndex];
                  return (
                    <div key={slotIndex} className="flex-1">
                      <AnimatePresence mode="popLayout">
                        {slotCard ? (
                          <motion.div
                            key={slotCard.id + slotIndex}
                            initial={{ opacity: 0, y: 20, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.98 }}
                            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                            className="flex flex-col items-center"
                          >
                            <TarotCard size="small" interactive={true} />
                            <p className="mt-4 text-[10px] tracking-[0.22em] text-white/45">
                              {slotIndex === 0 ? 'PAST' : slotIndex === 1 ? 'PRESENT' : 'FUTURE'}
                            </p>
                          </motion.div>
                        ) : (
                          <motion.div
                            key={`empty-${slotIndex}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="h-40 md:h-52 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-center"
                          >
                            <div className="text-center">
                              <div className="mx-auto h-10 w-10 rounded-full border border-white/10 bg-black/30"></div>
                              <p className="mt-4 text-[10px] tracking-[0.22em] text-white/45">
                                {slotIndex === 0 ? 'PAST' : slotIndex === 1 ? 'PRESENT' : 'FUTURE'}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
              <p className="mt-6 text-xs text-white/55 leading-relaxed">
                选满三张后，牌会自动进入翻牌仪式。你只需要继续保持专注。
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.9 }}
            className="relative"
          >
            <div className="relative w-full max-w-[720px] mx-auto h-[460px] md:h-[520px]">
              {deck.map((card, index) => {
                const isPicked = pickedIndices.has(index);
                const total = deck.length || 1;
                const t = total === 1 ? 0.5 : index / (total - 1);
                // 扩大选卡范围：将展开角度从 36 度 (-18~18) 扩大到 60 度 (-30~30)
                const angle = -30 + t * 60;
                const rad = (angle * Math.PI) / 180;
                // 将半径也适当放大，让卡牌扇形更平缓开阔
                const radius = 320;
                const x = Math.sin(rad) * radius;
                const y = (1 - Math.cos(rad)) * radius;
                const z = Math.round((0.5 - Math.abs(t - 0.5)) * 100);

                return (
                  <motion.button
                    key={index}
                    type="button"
                    onClick={() => handlePickCard(index, card)}
                    disabled={selectedCards.length >= 3 || isPicked}
                    initial={{ opacity: 0, y: 80, rotateZ: angle * 0.7, scale: 0.96 }}
                    animate={{
                      opacity: isPicked ? 0 : 1,
                      x,
                      y: isPicked ? y - 80 : y,
                      rotateZ: angle,
                      scale: isPicked ? 0.86 : 1
                    }}
                    transition={{ duration: 0.75, delay: 0.1 + index * 0.02, ease: [0.16, 1, 0.3, 1] }}
                    // 悬停时往上移动更多，方便看清和点击
                    whileHover={!isPicked && selectedCards.length < 3 ? { y: y - 28, scale: 1.05 } : {}}
                    whileTap={!isPicked && selectedCards.length < 3 ? { scale: 0.99 } : {}}
                    className={`absolute left-1/2 top-12 -translate-x-1/2 origin-bottom cursor-pointer outline-none ${isPicked ? 'pointer-events-none' : ''}`}
                    style={{ zIndex: 10 + z }}
                  >
                    <TarotCard delay={0} className="pointer-events-none" />
                  </motion.button>
                );
              })}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 1 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 w-full max-w-[520px] text-center"
              >
                <p className="text-xs tracking-[0.24em] text-white/45">
                  CLICK TO PICK • TRUST YOUR FIRST IMPULSE
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
