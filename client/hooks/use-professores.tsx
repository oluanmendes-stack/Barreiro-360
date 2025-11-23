import React, { createContext, useState, useContext, ReactNode } from "react";
import { professoresCoordinadores as mockProfessores, ProfessorCoordenador } from "@/data/mock";

interface ProfessoresContextType {
  professores: ProfessorCoordenador[];
  addProfessor: (professor: Omit<ProfessorCoordenador, "id">) => void;
  updateProfessor: (id: number, professor: Partial<ProfessorCoordenador>) => void;
  deleteProfessor: (id: number) => void;
  getProfessorById: (id: number) => ProfessorCoordenador | undefined;
}

const ProfessoresContext = createContext<ProfessoresContextType | undefined>(undefined);

export function ProfessoresProvider({ children }: { children: ReactNode }) {
  const [professores, setProfessores] = useState<ProfessorCoordenador[]>(() => {
    const stored = localStorage.getItem("appProfessores");
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return mockProfessores;
      }
    }
    return mockProfessores;
  });

  const saveProfessores = (newProfessores: ProfessorCoordenador[]) => {
    setProfessores(newProfessores);
    localStorage.setItem("appProfessores", JSON.stringify(newProfessores));
  };

  const addProfessor = (professor: Omit<ProfessorCoordenador, "id">) => {
    const newProfessor: ProfessorCoordenador = {
      ...professor,
      id: Math.max(...professores.map((p) => p.id), 0) + 1,
    };
    saveProfessores([...professores, newProfessor]);
  };

  const updateProfessor = (id: number, updates: Partial<ProfessorCoordenador>) => {
    const updated = professores.map((p) => (p.id === id ? { ...p, ...updates } : p));
    saveProfessores(updated);
  };

  const deleteProfessor = (id: number) => {
    saveProfessores(professores.filter((p) => p.id !== id));
  };

  const getProfessorById = (id: number) => {
    return professores.find((p) => p.id === id);
  };

  return (
    <ProfessoresContext.Provider value={{ professores, addProfessor, updateProfessor, deleteProfessor, getProfessorById }}>
      {children}
    </ProfessoresContext.Provider>
  );
}

export function useProfessores() {
  const context = useContext(ProfessoresContext);
  if (context === undefined) {
    throw new Error("useProfessores must be used within ProfessoresProvider");
  }
  return context;
}
