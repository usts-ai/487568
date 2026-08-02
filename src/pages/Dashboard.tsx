import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import CandidateCard from '../components/CandidateCard';
import OfferCard from '../components/OfferCard';
import { RecruitmentChart, SourcesChart } from '../components/Charts';
import { stats, candidats, offres, activites } from '../data/mockData';

const Dashboard: React.FC = () => {
  const [activeSection, setActiveSection] = useState('vue');
  const [filter, setFilter] = useState('Tous');
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const vueRef = useRef<HTMLDivElement>(null);
  const candidatsRef = useRef<HTMLDivElement>(null);
  const offresRef = useRef<HTMLDivElement>(null);
  const analyticsRef = useRef<HTMLDivElement>(null);

  const sectionRefs: Record<string, React.RefObject<HTMLDivElement | null>> = {
    vue: vueRef,
    candidats: candidatsRef,
    offres: offresRef,
    analytics: analyticsRef,
  };

  const onNavigate = useCallback((id: string) => {
    setActiveSection(id);
    const ref = sectionRefs[id];
    if (ref?.current) {
      const top = ref.current.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filters = ['Tous', 'Nouveau', 'Matching', 'Entretien', 'Shortlist'];
  const filtered =
    filter === 'Tous' ? candidats : candidats.filter((c) => c.statut === filter);

  return (
    <div className="min-h-screen bg-[#060d18] text-white overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#007BFF]/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-[#7B1FA2]/12 rounded-full blur-[100px]" />
        <div className="absolute top-1/3 left-0 w-[350px] h-[350px] bg-[#40E0D0]/08 rounded-full blur-[90px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <Header activeSection={activeSection} onNavigate={onNavigate} />

      <main className="relative z-10">
        <section ref={heroRef} className="relative pt-24 md:pt-32 pb-12 md:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <motion.div style={{ y: heroY, opacity: heroOpacity }} className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#40E0D0]/10 border border-[#40E0D0]/25 mb-5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#40E0D0] animate-pulse" />
                  <span className="text-[11px] sm:text-xs text-[#40E0D0] font-medium tracking-wide">
                    IA de matching active — 426 profils analysés
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-5"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  Recrutez{' '}
                  <span className="bg-gradient-to-r from-[#007BFF] via-[#40E0D0] to-[#92FE9D] bg-clip-text text-transparent">
                    plus vite
                  </span>
                  ,{' '}
                  <span className="relative inline-block">
                    plus juste
                    <motion.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.8, delay: 0.8 }}
                      className="absolute -bottom-1 left-0 right-0 h-1 origin-left rounded-full bg-gradient-to-r from-[#7B1FA2] to-[#40E0D0]"
                    />
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.25 }}
                  className="text-white/50 text-sm sm:text-base md:text-lg max-w-lg leading-relaxed mb-8"
                >
                  TalentIA transforme votre recrutement grâce à l&apos;intelligence artificielle :
                  profiling automatique des CV, matching intelligent et tableau de bord analytique
                  en temps réel.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.35 }}
                  className="flex flex-wrap gap-3"
                >
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onNavigate('candidats')}
                    className="px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#007BFF] to-[#40E0D0] shadow-xl shadow-blue-500/25"
                  >
                    Explorer les matchs IA
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onNavigate('analytics')}
                    className="px-6 py-3 rounded-full text-sm font-semibold text-white/80 border border-white/15 hover:border-[#40E0D0]/40 hover:text-white transition-colors"
                  >
                    Voir les analytics
                  </motion.button>
                </motion.div>
              </div>

              <motion.div
                style={{ scale: heroScale }}
                className="relative hidden sm:block"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, rotateY: -8 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  transition={{ duration: 0.9, delay: 0.3 }}
                  className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-blue-900/40"
                >
                  <img
                    src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900&q=80"
                    alt="Équipe de recrutement collaborative"
                    className="w-full h-64 md:h-80 lg:h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#0a1628]/80 via-transparent to-[#7B1FA2]/30" />

                  <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.9, duration: 0.5 }}
                    className="absolute top-4 right-4 sm:top-6 sm:right-6 px-3 py-2 rounded-xl bg-[#0a1628]/80 backdrop-blur-md border border-[#40E0D0]/30"
                  >
                    <p className="text-[10px] text-white/50 uppercase tracking-wider">Score moyen</p>
                    <p className="text-xl font-bold text-[#40E0D0]" style={{ fontFamily: 'Syne, sans-serif' }}>
                      91.4%
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1, duration: 0.5 }}
                    className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 p-3 sm:p-4 rounded-2xl bg-[#0a1628]/85 backdrop-blur-md border border-white/10"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-2">
                        {candidats.slice(0, 4).map((c) => (
                          <img
                            key={c.id}
                            src={c.photo}
                            alt=""
                            className="w-8 h-8 rounded-full border-2 border-[#0a1628] object-cover"
                          />
                        ))}
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm text-white font-medium">+48 nouveaux matchs</p>
                        <p className="text-[10px] sm:text-xs text-white/40">Analyse IA en cours…</p>
                      </div>
                      <div className="ml-auto">
                        <div className="w-8 h-8 rounded-full border-2 border-[#40E0D0]/30 border-t-[#40E0D0] animate-spin" />
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </section>

        <section ref={vueRef} id="vue" className="px-4 sm:px-6 lg:px-8 pb-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
              {stats.map((s, i) => (
                <StatCard
                  key={s.id}
                  label={s.label}
                  value={s.value}
                  delta={s.delta}
                  trend={s.trend}
                  color={s.color}
                  suffix={s.suffix}
                  delay={i * 0.1}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-4 md:gap-6">
            <div className="lg:col-span-2">
              <RecruitmentChart />
            </div>
            <div>
              <SourcesChart />
            </div>
          </div>
        </section>

        <section ref={candidatsRef} id="candidats" className="px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 md:mb-8">
              <div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-2xl sm:text-3xl md:text-4xl font-bold"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  Candidats{' '}
                  <span className="bg-gradient-to-r from-[#40E0D0] to-[#007BFF] bg-clip-text text-transparent">
                    scorés par l&apos;IA
                  </span>
                </motion.h2>
                <p className="text-white/40 text-sm mt-2">
                  Profiling automatique et correspondances intelligentes
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {filters.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                      filter === f
                        ? 'bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white shadow-lg shadow-cyan-500/20'
                        : 'bg-white/5 text-white/50 hover:text-white border border-white/10'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={filter}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
              >
                {filtered.map((c, i) => (
                  <CandidateCard
                    key={c.id}
                    nom={c.nom}
                    poste={c.poste}
                    score={c.score}
                    competences={c.competences}
                    photo={c.photo}
                    statut={c.statut}
                    index={i}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        <section ref={offresRef} id="offres" className="px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 md:mb-8">
              <div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-2xl sm:text-3xl md:text-4xl font-bold"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  Offres d&apos;emploi
                </motion.h2>
                <p className="text-white/40 text-sm mt-2">
                  Gérez et diffusez vos annonces sur tous les job boards
                </p>
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="self-start sm:self-auto px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#7B1FA2] to-[#007BFF] shadow-lg shadow-purple-500/20"
              >
                + Créer une offre
              </motion.button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {offres.map((o, i) => (
                <OfferCard
                  key={o.id}
                  titre={o.titre}
                  lieu={o.lieu}
                  candidats={o.candidats}
                  scoreMoyen={o.scoreMoyen}
                  statut={o.statut}
                  image={o.image}
                  index={i}
                />
              ))}
            </div>
          </div>
        </section>

        <section ref={analyticsRef} id="analytics" className="px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="max-w-7xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              Activité en{' '}
              <span className="bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] bg-clip-text text-transparent">
                temps réel
              </span>
            </motion.h2>
            <p className="text-white/40 text-sm mb-6 md:mb-8">
              Suivi live des processus de recrutement et performances
            </p>

            <div className="grid lg:grid-cols-5 gap-4 md:gap-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-3 rounded-2xl p-4 sm:p-6 bg-white/[0.03] border border-white/10 backdrop-blur-sm"
              >
                <h3
                  className="text-white font-bold text-lg mb-5"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  Fil d&apos;activité
                </h3>
                <div className="space-y-3">
                  {activites.map((a, i) => (
                    <motion.div
                      key={a.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ x: 6 }}
                      className="flex items-start gap-3 p-3 sm:p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#40E0D0]/20 transition-colors"
                    >
                      <div className="w-9 h-9 shrink-0 rounded-xl bg-gradient-to-br from-[#007BFF]/30 to-[#40E0D0]/20 flex items-center justify-center">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#40E0D0" strokeWidth="2">
                          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                        </svg>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-white/80 leading-snug">{a.texte}</p>
                        <p className="text-[11px] text-white/35 mt-1">{a.heure}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
                className="lg:col-span-2 rounded-2xl overflow-hidden border border-white/10 relative min-h-[280px]"
              >
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                  alt="Réunion équipe RH"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060d18] via-[#060d18]/70 to-[#007BFF]/20" />
                <div className="relative z-10 h-full flex flex-col justify-end p-5 sm:p-6">
                  <p className="text-[11px] uppercase tracking-widest text-[#40E0D0] mb-2">
                    Insight IA
                  </p>
                  <h3
                    className="text-xl sm:text-2xl font-bold text-white mb-2"
                    style={{ fontFamily: 'Syne, sans-serif' }}
                  >
                    +28% de matchs pertinents ce mois
                  </h3>
                  <p className="text-white/50 text-sm mb-4">
                    Votre algorithme de scoring s&apos;affine : les profils tech atteignent un taux
                    de conversion record.
                  </p>
                  <div className="flex gap-3">
                    <div className="flex-1 p-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
                      <p className="text-lg font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
                        4.2j
                      </p>
                      <p className="text-[10px] text-white/40">Délai moyen</p>
                    </div>
                    <div className="flex-1 p-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
                      <p className="text-lg font-bold text-[#40E0D0]" style={{ fontFamily: 'Syne, sans-serif' }}>
                        94%
                      </p>
                      <p className="text-[10px] text-white/40">Précision IA</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl overflow-hidden border border-white/10"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#007BFF]/30 via-[#7B1FA2]/25 to-[#40E0D0]/20" />
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 20% 50%, #007BFF55, transparent 50%), radial-gradient(circle at 80% 50%, #40E0D055, transparent 50%)',
                }}
              />
              <div className="relative z-10 px-6 py-12 sm:px-12 sm:py-16 md:py-20 text-center">
                <h2
                  className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  Prêt à révolutionner
                  <br className="hidden sm:block" /> votre recrutement ?
                </h2>
                <p className="text-white/50 text-sm sm:text-base max-w-xl mx-auto mb-8">
                  Déployez TalentIA en quelques minutes. Matching IA, analytics avancés et gestion
                  d&apos;offres — tout-en-un.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-semibold text-[#060d18] bg-gradient-to-r from-[#40E0D0] to-[#92FE9D] shadow-xl shadow-cyan-500/30"
                  >
                    Démarrer gratuitement
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-semibold text-white border border-white/20 hover:bg-white/5 transition-colors"
                  >
                    Demander une démo
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
