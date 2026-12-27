import { CourseModule, Lesson } from '../types/course';
import { curriculumPart1 } from './curriculumPart1';
import { curriculumPart2 } from './curriculumPart2';

export const courseModules: CourseModule[] = [
  ...curriculumPart1,
  ...curriculumPart2,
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
