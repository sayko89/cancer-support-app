import { createContext, useContext, useState } from 'react';
import { initialExperiences } from '../data/experiences';

const ExperiencesContext = createContext(null);

export function ExperiencesProvider({ children }) {
  const [experiences, setExperiences] = useState(initialExperiences);

  function addExperience(title, description) {
    const newEntry = {
      id: String(Date.now()),
      title,
      description,
      author: 'You',
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      category: 'Personal',
    };
    setExperiences((prev) => [newEntry, ...prev]);
  }

  return (
    <ExperiencesContext.Provider value={{ experiences, addExperience }}>
      {children}
    </ExperiencesContext.Provider>
  );
}

export function useExperiences() {
  const ctx = useContext(ExperiencesContext);
  if (!ctx) throw new Error('useExperiences must be used inside ExperiencesProvider');
  return ctx;
}
