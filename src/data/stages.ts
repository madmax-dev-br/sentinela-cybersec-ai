import { CourseModule } from '../types/course';
import { courseModules } from './curriculum';

export interface Stage {
  id: string;
  title: string;
  /** Nome curto, para a faixa de aulas. */
  short: string;
  description: string;
  modules: CourseModule[];
}

const plan: (Omit<Stage, 'modules'> & { numbers: string[] })[] = [
  {
    id: 'fundamentos',
    title: 'Fundamentos',
    short: 'Fundamentos',
    description: 'Lei, sistemas, redes, programação, criptografia e risco. Comece aqui, mesmo sem experiência.',
    numbers: ['00', 'B1', 'B2', 'B3', 'B4', 'B5', 'B6'],
  },
  {
    id: 'panorama',
    title: 'Segurança moderna e IA',
    short: 'Panorama',
    description: 'Uma volta completa pelos temas atuais, de Zero Trust a agentes de IA.',
    numbers: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10'],
  },
  {
    id: 'defesa',
    title: 'Defesa',
    short: 'Defesa',
    description: 'Identidade, endpoint, vulnerabilidades, detecção, incidentes, malware e inteligência.',
    numbers: ['11', '12', '13', '14', '15', '16', '17'],
  },
  {
    id: 'ataque',
    title: 'Ataque autorizado',
    short: 'Ataque',
    description: 'Pentest, aplicações web, Active Directory e purple team, sempre com permissão.',
    numbers: ['18', '19', '20'],
  },
  {
    id: 'plataformas',
    title: 'Nuvem, software e dispositivos',
    short: 'Nuvem',
    description: 'Nuvem, containers, cadeia de suprimentos, celulares, IoT e sistemas industriais.',
    numbers: ['21', '22', '23'],
  },
  {
    id: 'ia',
    title: 'IA em profundidade',
    short: 'IA',
    description: 'LLM, RAG, agentes e MCP: como atacar, proteger e projetar.',
    numbers: ['24', '25'],
  },
  {
    id: 'governanca',
    title: 'Governança',
    short: 'Gestão',
    description: 'Programa de segurança, auditoria, fornecedores, LGPD e regulação.',
    numbers: ['26'],
  },
];

export const stages: Stage[] = plan.map(({ numbers, ...stage }) => ({
  ...stage,
  modules: courseModules.filter((m) => numbers.includes(m.number)),
}));
