import { allLessons } from '../data/curriculum';
import { UserProgress } from '../types/course';

/** A aula aberta por último, se ainda não foi concluída; senão, a próxima pendente depois dela. */
export function getNextLesson(progress: UserProgress) {
  const pending = (l: { id: string }) => !progress.completedLessons.includes(l.id);
  const last = allLessons.findIndex((l) => l.id === progress.lastLessonId);
  return allLessons.slice(Math.max(0, last)).find(pending) ?? allLessons.find(pending) ?? allLessons[0];
}
