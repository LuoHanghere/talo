import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TarotCard as TarotCardType } from '../../store/useTarotStore';

interface TarotCardProps {
  card?: TarotCardType;
  isFlipped?: boolean;
  onClick?: () => void;
  className?: string;
  delay?: number;
  interactive?: boolean; // 是否允许悬停浮动
  size?: 'small' | 'large';
}

export const TarotCard: React.FC<TarotCardProps> = ({ 
  card, 
  isFlipped = false, 
  onClick, 
  className = '', 
  delay = 0,
  interactive = false,
  size = 'small'
}) => {
  const [hovered, setHovered] = useState(false);

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, delay }
    },
    hover: interactive ? {
      y: -15,
      rotateX: 6,
      rotateY: -6,
      boxShadow: '0 30px 70px -18px rgba(0, 0, 0, 0.75), 0 0 45px rgba(124, 58, 237, 0.22)',
      transition: { duration: 0.3 }
    } : {}
  };

  // 卡牌背面的精美花纹图片
  const backImage = '/tarot/back.png'; // 使用本地 public 目录下的 back.png

  const isLarge = size === 'large';
  const widthClass = isLarge ? 'w-48 md:w-64' : 'w-24 md:w-32';
  const heightClass = isLarge ? 'h-80 md:h-96' : 'h-40 md:h-52';

  return (
    <motion.div
      className={`relative ${widthClass} ${heightClass} cursor-pointer perspective-1000 ${className}`}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      onClick={onClick}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <motion.div
        className="w-full h-full relative preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.9, type: 'spring', stiffness: 70, damping: 14, mass: 1.1 }}
      >
        <div className="absolute w-full h-full backface-hidden rounded-2xl overflow-hidden border border-white/10 bg-[rgba(255,255,255,0.03)] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)]">
          <div className="absolute inset-0 opacity-90" style={{ backgroundImage: `url(${backImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
          <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_0%,rgba(255,255,255,0.12)_0%,rgba(0,0,0,0)_60%),linear-gradient(180deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.52)_100%)]"></div>
          <div className="absolute inset-3 rounded-[18px] border border-[color:var(--hairline)]"></div>
          <div className="absolute inset-[18px] rounded-[14px] border border-white/8"></div>
          <motion.div
            animate={interactive && hovered ? { x: ['-65%', '65%'] } : { x: '-65%' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-y-0 left-0 w-[65%] opacity-40"
            style={{
              background:
                'linear-gradient(105deg, rgba(246,215,139,0) 0%, rgba(246,215,139,0.32) 42%, rgba(246,215,139,0) 78%)',
              mixBlendMode: 'screen'
            }}
          ></motion.div>
        </div>

        <div 
          className="absolute w-full h-full backface-hidden rounded-2xl overflow-hidden border border-[color:var(--hairline)] shadow-[0_55px_110px_-50px_rgba(0,0,0,0.85),0_0_60px_rgba(246,215,139,0.12)] bg-black"
          style={{ transform: 'rotateY(180deg)' }}
        >
          {card && (
            <div className={`w-full h-full relative ${card.isReversed ? 'rotate-180' : ''}`}>
              <img src={card.imageUrl} alt={card.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-[radial-gradient(140%_120%_at_50%_0%,rgba(255,255,255,0.18)_0%,rgba(0,0,0,0)_55%),linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.68)_78%,rgba(0,0,0,0.92)_100%)]"></div>
              <div className="absolute inset-3 rounded-[18px] border border-[rgba(246,215,139,0.22)]"></div>
              <motion.div
                animate={isFlipped ? { opacity: [0.12, 0.24, 0.12] } : { opacity: 0 }}
                transition={{ repeat: Infinity, duration: 5.4, ease: 'easeInOut' }}
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'linear-gradient(110deg, rgba(246,215,139,0) 0%, rgba(246,215,139,0.22) 48%, rgba(246,215,139,0) 100%)', mixBlendMode: 'soft-light' }}
              ></motion.div>
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                <p className="text-[color:var(--gold)] font-[family-name:var(--serif)] text-center font-semibold tracking-[0.22em] text-base md:text-lg drop-shadow-[0_10px_26px_rgba(0,0,0,0.75)]">
                  {card.name}
                </p>
                <p className="mt-1 text-[color:var(--gold)]/65 text-[10px] text-center font-[family-name:var(--sans)] tracking-[0.28em]">
                  {card.isReversed ? 'REVERSED' : 'UPRIGHT'}
                </p>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};
