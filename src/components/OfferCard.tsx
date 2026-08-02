import React from 'react';
import { motion } from 'framer-motion';

interface OfferCardProps {
  titre: string;
  lieu: string;
  candidats: number;
  scoreMoyen: number;
  statut: string;
  image: string;
  index: number;
}

const OfferCard: React.FC<OfferCardProps> = ({
  titre,
  lieu,
  candidats,
  scoreMoyen,
  statut,
  image,
  index,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, transition: { duration: 0.25 } }}
      className="group relative rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03] backdrop-blur-sm"
    >
      <div className="relative h-36 sm:h-40 overflow-hidden">
        <motion.img
          src={image}
          alt={titre}
          className="w-full h-full object-cover"
          loading="lazy"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-[#0a1628]/40 to-transparent" />
        <span
          className={`absolute top-3 right-3 text-[10px] sm:text-xs px-2.5 py-1 rounded-full font-medium backdrop-blur-md ${
            statut === 'Active'
              ? 'bg-[#40E0D0]/20 text-[#40E0D0] border border-[#40E0D0]/30'
              : 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
          }`}
        >
          {statut}
        </span>
      </div>

      <div className="p-4 sm:p-5 -mt-6 relative z-10">
        <h4
          className="text-white font-bold text-base sm:text-lg mb-1"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          {titre}
        </h4>
        <p className="text-white/45 text-xs sm:text-sm mb-4 flex items-center gap-1.5">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {lieu}
        </p>

        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="text-white font-semibold text-sm sm:text-base">{candidats}</span>
            <span className="text-white/35 text-[10px] uppercase tracking-wider">Candidats</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[#40E0D0] font-semibold text-sm sm:text-base">{scoreMoyen}%</span>
            <span className="text-white/35 text-[10px] uppercase tracking-wider">Score moyen</span>
          </div>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="ml-auto px-3 py-2 rounded-xl text-xs font-semibold text-white bg-white/5 border border-white/10 group-hover:bg-gradient-to-r group-hover:from-[#007BFF] group-hover:to-[#40E0D0] group-hover:border-transparent transition-all"
          >
            Gérer
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
};

export default OfferCard;
