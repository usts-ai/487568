import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';

interface StatCardProps {
  label: string;
  value: number;
  delta: string;
  trend: 'up' | 'down';
  color: string;
  suffix?: string;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  delta,
  trend,
  color,
  suffix = '',
  delay = 0,
}) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toLocaleString('fr-FR'));
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 1.6,
      delay: delay + 0.3,
      ease: [0.22, 1, 0.36, 1],
    });
    const unsub = rounded.on('change', (v) => setDisplay(v));
    return () => {
      controls.stop();
      unsub();
    };
  }, [count, value, delay, rounded]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="relative group overflow-hidden rounded-2xl p-5 md:p-6 bg-white/[0.03] border border-white/10 backdrop-blur-sm"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 30% 20%, ${color}22, transparent 60%)`,
        }}
      />
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-3">
          <span className="text-white/50 text-xs md:text-sm font-medium tracking-wide">{label}</span>
          <span
            className={`text-[11px] md:text-xs font-semibold px-2 py-0.5 rounded-full ${
              trend === 'up'
                ? 'bg-[#40E0D0]/15 text-[#40E0D0]'
                : 'bg-rose-500/15 text-rose-400'
            }`}
          >
            {delta}
          </span>
        </div>
        <div className="flex items-baseline gap-1">
          <span
            className="text-3xl md:text-4xl font-bold text-white tracking-tight"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            {display}
          </span>
          {suffix && <span className="text-lg text-white/50 font-medium">{suffix}</span>}
        </div>
        <div className="mt-4 h-1 rounded-full bg-white/5 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(100, (value / (suffix ? 100 : 2000)) * 100)}%` }}
            transition={{ duration: 1.4, delay: delay + 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${color}, #40E0D0)` }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
