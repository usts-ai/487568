import React from 'react';
import { motion } from 'framer-motion';

interface CandidateCardProps {
  nom: string;
  poste: string;
  score: number;
  competences: string[];
  photo: string;
  statut: string;
  index: number;
}

const statusColors: Record<string, string> = {
  Nouveau: 'bg-[#007BFF]/20 text-[#007BFF]',
  Entretien: 'bg-[#7B1FA2]/25 text-[#c77dff]',
  Matching: 'bg-[#40E0D0]/20 text-[#40E0D0]',
  Shortlist: 'bg-[#92FE9D]/20 text-[#92FE9D]',
};

const CandidateCard: React.FC<CandidateCardProps> = ({
  nom,
  poste,
  score,
  competences,
  photo,
  statut,
  index,
}) => {
  const circumference = 2 * Math.PI * 28;
  const offset = circumference - (score / 100) * circumference;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8, transition: { duration: 0.25 } }}
      className="group relative rounded-2xl overflow-hidden bg-white/[0.03] border border-white/10 backdrop-blur-sm hover:border-[#40E0D0]/30 transition-colors duration-300"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#007BFF]/0 via-transparent to-[#7B1FA2]/0 group-hover:from-[#007BFF]/10 group-hover:to-[#7B1FA2]/10 transition-all duration-500" />

      <div className="relative p-4 sm:p-5">
        <div className="flex items-start gap-3 sm:gap-4">
          <div className="relative shrink-0">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden ring-2 ring-white/10 group-hover:ring-[#40E0D0]/40 transition-all duration-300">
              <img src={photo} alt={nom} className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#40E0D0] border-2 border-[#0a1628] flex items-center justify-center">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#0a1628" strokeWidth="3">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h4
                  className="text-white font-semibold text-sm sm:text-base truncate"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  {nom}
                </h4>
                <p className="text-white/45 text-xs sm:text-sm truncate">{poste}</p>
              </div>
              <span className={`shrink-0 text-[10px] sm:text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[statut] || 'bg-white/10 text-white/60'}`}>
                {statut}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-4">
          <div className="relative w-16 h-16 shrink-0">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
              <motion.circle
                cx="32"
                cy="32"
                r="28"
                fill="none"
                stroke={`url(#scoreGrad-${index})`}
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                whileInView={{ strokeDashoffset: offset }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: index * 0.08 + 0.3, ease: [0.22, 1, 0.36, 1] }}
              />
              <defs>
                <linearGradient id={`scoreGrad-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#007BFF" />
                  <stop offset="100%" stopColor="#40E0D0" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
                {score}
              </span>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-[10px] uppercase tracking-wider text-white/35 mb-2">Score IA</p>
            <div className="flex flex-wrap gap-1.5">
              {competences.map((c) => (
                <span
                  key={c}
                  className="text-[10px] sm:text-xs px-2 py-0.5 rounded-md bg-white/5 text-white/60 border border-white/5 group-hover:border-[#40E0D0]/20 transition-colors"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-4 w-full py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#007BFF]/80 to-[#40E0D0]/70 opacity-80 group-hover:opacity-100 transition-opacity"
        >
          Voir le profil
        </motion.button>
      </div>
    </motion.article>
  );
};

export default CandidateCard;
