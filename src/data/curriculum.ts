import { CourseModule, Lesson } from '../types/course';
import { curriculumPart1 } from './curriculumPart1';
import { curriculumPart2 } from './curriculumPart2';
import { identityModule } from './curriculumIdentity';
import { endpointModule } from './curriculumEndpoint';
import { vulnModule } from './curriculumVuln';
import { socModule } from './curriculumSoc';
import { incidentModule } from './curriculumIncident';
import { malwareModule } from './curriculumMalware';
import { intelModule } from './curriculumIntel';
import { pentestModule } from './curriculumPentest';
import { webAppModule } from './curriculumWebApp';
import { infraModule } from './curriculumInfra';
import { cloudModule } from './curriculumCloud';
import { supplyModule } from './curriculumSupply';
import { devicesModule } from './curriculumDevices';
import { llmModule } from './curriculumLlm';
import { agentsModule } from './curriculumAgents';
import { governanceModule } from './curriculumGovernance';
import { ethicsModule } from './curriculumEthics';
import { systemsModule } from './curriculumSystems';
import { networkModule } from './curriculumNetworks';
import { codingModule } from './curriculumCoding';
import { cryptoModule } from './curriculumCrypto';
import { riskModule } from './curriculumRisk';
import { socialModule } from './curriculumSocial';

export const courseModules: CourseModule[] = [
  ethicsModule,
  systemsModule,
  networkModule,
  codingModule,
  cryptoModule,
  riskModule,
  socialModule,
  ...curriculumPart1,
  ...curriculumPart2,
  identityModule,
  endpointModule,
  vulnModule,
  socModule,
  incidentModule,
  malwareModule,
  intelModule,
  pentestModule,
  webAppModule,
  infraModule,
  cloudModule,
  supplyModule,
  devicesModule,
  llmModule,
  agentsModule,
  governanceModule,
];

export const allLessons: (Lesson & { moduleId: string; moduleNumber: string; moduleTitle: string })[] =
  courseModules.flatMap((mod) =>
    mod.lessons.map((lesson) => ({
      ...lesson,
      moduleId: mod.id,
      moduleNumber: mod.number,
      moduleTitle: mod.title,
    }))
  );

export function getLessonById(lessonId: string) {
  return allLessons.find((l) => l.id === lessonId);
}

export function getModuleDurationMin(mod: CourseModule): number {
  return mod.lessons.reduce((sum, lesson) => sum + lesson.durationMin, 0);
}

export const totalCourseDurationMin: number = allLessons.reduce(
  (sum, lesson) => sum + lesson.durationMin,
  0
);

export function formatDuration(totalMin: number): string {
  const hours = Math.floor(totalMin / 60);
  const mins = totalMin % 60;
  if (hours === 0) return `${mins} min`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h${String(mins).padStart(2, '0')}`;
}
