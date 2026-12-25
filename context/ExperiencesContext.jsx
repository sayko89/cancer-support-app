import { createContext, useContext } from 'react';
import { sampleExperiences } from '../data/experiences';
import { usePersistentState } from '../hooks/usePersistentState';
import { createExperience, isExperienceList, removeExperience } from '../lib/experiences';
import { useSession } from './SessionContext';

const ExperiencesContext = createContext(null);
const EMPTY = [];

export function ExperiencesProvider({ children }) {
  const { user } = useSession();
  const [stories, update, ready] = usePersistentState('experiences', EMPTY, isExperienceList);

  const own = stories.filter((e) => e.owner === user?.email);

  const value = {
    // Hikayeler yalnızca yazan hesaba görünür: aynı telefonu kullanan başka biri okuyamaz.
    experiences: [...own.map((e) => ({ ...e, mine: true })), ...sampleExperiences],
    ownCount: own.length,
    addExperience: (fields) =>
      update((list) => [createExperience({ ...fields, owner: user.email }), ...list]),
    deleteExperience: (id) => update((list) => removeExperience(list, id, user.email)),
  };

  if (!ready) return null;
  return <ExperiencesContext.Provider value={value}>{children}</ExperiencesContext.Provider>;
}

export function useExperiences() {
  const ctx = useContext(ExperiencesContext);
  if (!ctx) throw new Error('useExperiences, ExperiencesProvider içinde kullanılmalı');
  return ctx;
}
