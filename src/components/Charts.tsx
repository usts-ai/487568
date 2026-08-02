import React from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { candidaturesParMois, sourcesCandidats } from '../data/mockData';

const tooltipStyle = {
  backgroundColor: '#0f1c30',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 12,
  color: '#fff',
  fontSize: 12,
  boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
};

export const RecruitmentChart: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration: 0.6 }}
    className="rounded-2xl p-4 sm:p-6 bg-white/[0.03] border border-white/10 backdrop-blur-sm h-full"
  >
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
      <div>
        <h3
          className="text-white font-bold text-lg md:text-xl"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          Pipeline de recrutement
        </h3>
        <p className="text-white/40 text-xs md:text-sm mt-1">Candidatures vs matchs IA</p>
      </div>
      <div className="flex items-center gap-4 text-xs">
        <span className="flex items-center gap-1.5 text-white/60">
          <span className="w-2.5 h-2.5 rounded-full bg-[#007BFF]" />
          Candidatures
        </span>
        <span className="flex items-center gap-1.5 text-white/60">
          <span className="w-2.5 h-2.5 rounded-full bg-[#40E0D0]" />
          Matchs IA
        </span>
      </div>
    </div>
    <div className="h-56 sm:h-64 md:h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={candidaturesParMois} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="gradCand" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#007BFF" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#007BFF" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradMatch" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#40E0D0" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#40E0D0" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
          <XAxis dataKey="mois" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Area
            type="monotone"
            dataKey="candidatures"
            stroke="#007BFF"
            strokeWidth={2.5}
            fill="url(#gradCand)"
            animationDuration={1500}
          />
          <Area
            type="monotone"
            dataKey="matchs"
            stroke="#40E0D0"
            strokeWidth={2.5}
            fill="url(#gradMatch)"
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </motion.div>
);

export const SourcesChart: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration: 0.6, delay: 0.15 }}
    className="rounded-2xl p-4 sm:p-6 bg-white/[0.03] border border-white/10 backdrop-blur-sm h-full"
  >
    <h3
      className="text-white font-bold text-lg md:text-xl mb-1"
      style={{ fontFamily: 'Syne, sans-serif' }}
    >
      Sources candidats
    </h3>
    <p className="text-white/40 text-xs md:text-sm mb-4">Répartition des canaux</p>
    <div className="h-48 sm:h-56 w-full relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={sourcesCandidats}
            cx="50%"
            cy="50%"
            innerRadius="55%"
            outerRadius="80%"
            paddingAngle={4}
            dataKey="value"
            animationDuration={1200}
          >
            {sourcesCandidats.map((entry) => (
              <Cell key={entry.name} fill={entry.color} stroke="transparent" />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${value}%`, 'Part']} />
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center">
          <p className="text-2xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
            100%
          </p>
          <p className="text-[10px] text-white/40 uppercase tracking-wider">Couverture</p>
        </div>
      </div>
    </div>
    <div className="grid grid-cols-2 gap-2 mt-2">
      {sourcesCandidats.map((s) => (
        <div key={s.name} className="flex items-center gap-2 text-xs text-white/55">
          <span className="w-2 h-2 rounded-full shrink-0" style={{ background: s.color }} />
          <span className="truncate">{s.name}</span>
          <span className="ml-auto text-white/80 font-medium">{s.value}%</span>
        </div>
      ))}
    </div>
  </motion.div>
);
