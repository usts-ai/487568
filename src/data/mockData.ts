export const stats = [
  { id: 1, label: 'Candidatures', value: 1847, delta: '+12%', trend: 'up' as const, color: '#007BFF' },
  { id: 2, label: 'Matchs IA', value: 426, delta: '+28%', trend: 'up' as const, color: '#40E0D0' },
  { id: 3, label: 'Offres actives', value: 64, delta: '+5%', trend: 'up' as const, color: '#7B1FA2' },
  { id: 4, label: 'Taux de conversion', value: 34, delta: '-2%', trend: 'down' as const, color: '#00C9FF', suffix: '%' },
];

export const candidaturesParMois = [
  { mois: 'Jan', candidatures: 120, matchs: 45 },
  { mois: 'Fév', candidatures: 145, matchs: 62 },
  { mois: 'Mar', candidatures: 190, matchs: 88 },
  { mois: 'Avr', candidatures: 210, matchs: 102 },
  { mois: 'Mai', candidatures: 265, matchs: 134 },
  { mois: 'Juin', candidatures: 298, matchs: 156 },
  { mois: 'Juil', candidatures: 312, matchs: 178 },
];

export const sourcesCandidats = [
  { name: 'LinkedIn', value: 38, color: '#007BFF' },
  { name: 'Site carrière', value: 24, color: '#40E0D0' },
  { name: 'Job boards', value: 22, color: '#7B1FA2' },
  { name: 'Cooptation', value: 16, color: '#92FE9D' },
];

export const candidats = [
  {
    id: 1,
    nom: 'Camille Dupont',
    poste: 'Product Designer',
    score: 96,
    competences: ['Figma', 'UX Research', 'Design System'],
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    statut: 'Nouveau',
  },
  {
    id: 2,
    nom: 'Alexandre Martin',
    poste: 'Ingénieur Full Stack',
    score: 92,
    competences: ['React', 'Node.js', 'TypeScript'],
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
    statut: 'Entretien',
  },
  {
    id: 3,
    nom: 'Sofia Benali',
    poste: 'Data Scientist',
    score: 89,
    competences: ['Python', 'NLP', 'Machine Learning'],
    photo: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80',
    statut: 'Matching',
  },
  {
    id: 4,
    nom: 'Thomas Lefèvre',
    poste: 'Lead DevOps',
    score: 87,
    competences: ['Kubernetes', 'AWS', 'CI/CD'],
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
    statut: 'Nouveau',
  },
  {
    id: 5,
    nom: 'Julie Moreau',
    poste: 'Responsable RH',
    score: 85,
    competences: ['Talent Acquisition', 'SIRH', 'Coaching'],
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    statut: 'Shortlist',
  },
  {
    id: 6,
    nom: 'Nicolas Petit',
    poste: 'Architecte Cloud',
    score: 91,
    competences: ['Azure', 'Terraform', 'Sécurité'],
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    statut: 'Entretien',
  },
];

export const offres = [
  {
    id: 1,
    titre: 'Développeur React Senior',
    lieu: 'Paris / Remote',
    candidats: 48,
    scoreMoyen: 78,
    statut: 'Active',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80',
  },
  {
    id: 2,
    titre: 'Data Engineer IA',
    lieu: 'Lyon',
    candidats: 32,
    scoreMoyen: 84,
    statut: 'Active',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80',
  },
  {
    id: 3,
    titre: 'UX Designer Produit',
    lieu: 'Bordeaux / Hybride',
    candidats: 27,
    scoreMoyen: 81,
    statut: 'En revue',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export const activites = [
  { id: 1, texte: "L'IA a scoré Camille Dupont à 96% pour Product Designer", heure: 'Il y a 2 min' },
  { id: 2, texte: 'Nouvelle offre publiée : Data Engineer IA', heure: 'Il y a 18 min' },
  { id: 3, texte: '12 candidatures synchronisées depuis LinkedIn', heure: 'Il y a 1 h' },
  { id: 4, texte: 'Entretien planifié avec Alexandre Martin', heure: 'Il y a 3 h' },
];

export const navItems = [
  { id: 'vue', label: 'Vue globale' },
  { id: 'candidats', label: 'Candidats IA' },
  { id: 'offres', label: 'Offres' },
  { id: 'analytics', label: 'Analytics' },
];
