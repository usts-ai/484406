export interface StatCard {
  id: string;
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: 'documents' | 'videos' | 'synthesis' | 'validated';
}

export interface AnalysisItem {
  id: string;
  title: string;
  type: 'PDF' | 'PPT' | 'Word' | 'Video';
  status: 'termine' | 'en_cours' | 'en_attente';
  objectives: number;
  date: string;
  progress: number;
  thumbnail: string;
}

export interface ChartMonth {
  month: string;
  documents: number;
  videos: number;
}

export interface DocType {
  type: string;
  count: number;
  color: string;
}

export const stats: StatCard[] = [
  { id: '1', label: 'Documents analyses', value: '1 247', change: '+18%', trend: 'up', icon: 'documents' },
  { id: '2', label: 'Videos traitees', value: '384', change: '+12%', trend: 'up', icon: 'videos' },
  { id: '3', label: 'Syntheses generees', value: '892', change: '+24%', trend: 'up', icon: 'synthesis' },
  { id: '4', label: 'Elements valides', value: '756', change: '+9%', trend: 'up', icon: 'validated' },
];

export const monthlyData: ChartMonth[] = [
  { month: 'Jan', documents: 42, videos: 18 },
  { month: 'Fev', documents: 58, videos: 24 },
  { month: 'Mar', documents: 71, videos: 31 },
  { month: 'Avr', documents: 65, videos: 28 },
  { month: 'Mai', documents: 89, videos: 42 },
  { month: 'Jun', documents: 94, videos: 48 },
];

export const docTypes: DocType[] = [
  { type: 'PDF', count: 412, color: '#87CEFA' },
  { type: 'PPT', count: 298, color: '#66BB6A' },
  { type: 'Word', count: 356, color: '#FFD700' },
  { type: 'Video', count: 181, color: '#5C6BC0' },
];

export const recentAnalyses: AnalysisItem[] = [
  {
    id: '1',
    title: 'Introduction a la pedagogie active',
    type: 'PDF',
    status: 'termine',
    objectives: 8,
    date: '02 Jun 2026',
    progress: 100,
    thumbnail: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=400&h=300&fit=crop',
  },
  {
    id: '2',
    title: 'Module evaluation formative',
    type: 'PPT',
    status: 'en_cours',
    objectives: 5,
    date: '01 Jun 2026',
    progress: 67,
    thumbnail: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop',
  },
  {
    id: '3',
    title: 'Cours video - Neurosciences appliquees',
    type: 'Video',
    status: 'en_cours',
    objectives: 12,
    date: '31 Mai 2026',
    progress: 45,
    thumbnail: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=300&fit=crop',
  },
  {
    id: '4',
    title: 'Guide competences transversales',
    type: 'Word',
    status: 'en_attente',
    objectives: 0,
    date: '30 Mai 2026',
    progress: 0,
    thumbnail: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&h=300&fit=crop',
  },
];

export const synthesisPreview = {
  title: 'Synthese pedagogique generee',
  objectives: [
    'Identifier les principes de la pedagogie active',
    'Appliquer des methodes d evaluation formative',
    'Concevoir des parcours d apprentissage adaptatifs',
  ],
  description:
    'Ce module presente les fondamentaux de la pedagogie active avec des exemples concrets. Les apprenants developperont des competences en conception de parcours et en evaluation formative.',
  confidence: 94,
};
