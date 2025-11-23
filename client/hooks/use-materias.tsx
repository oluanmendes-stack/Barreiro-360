import React, { createContext, useState, useContext, ReactNode } from "react";
import { materias as mockMaterias, Materia } from "@/data/mock";

interface MateriasContextType {
  materias: Materia[];
  addMateria: (materia: Omit<Materia, "id">) => void;
  updateMateria: (id: number, materia: Partial<Materia>) => void;
  deleteMateria: (id: number) => void;
  getMateriaById: (id: number) => Materia | undefined;
  addProjetoPesquisaToMateria: (materiaId: number, projetoId: number) => void;
  removeProjetoPesquisaFromMateria: (materiaId: number, projetoId: number) => void;
  addProjetoExtensaoToMateria: (materiaId: number, projetoId: number) => void;
  removeProjetoExtensaoFromMateria: (materiaId: number, projetoId: number) => void;
  addProfessorPesquisaToMateria: (materiaId: number, professorId: number) => void;
  removeProfessorPesquisaFromMateria: (materiaId: number, professorId: number) => void;
  addProfessorExtensaoToMateria: (materiaId: number, professorId: number) => void;
  removeProfessorExtensaoFromMateria: (materiaId: number, professorId: number) => void;
}

const MateriasContext = createContext<MateriasContextType | undefined>(undefined);

export function MateriasProvider({ children }: { children: ReactNode }) {
  const [materias, setMaterias] = useState<Materia[]>(() => {
    const stored = localStorage.getItem("appMaterias");
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return mockMaterias;
      }
    }
    return mockMaterias;
  });

  const saveMaterias = (newMaterias: Materia[]) => {
    setMaterias(newMaterias);
    localStorage.setItem("appMaterias", JSON.stringify(newMaterias));
  };

  const addMateria = (materia: Omit<Materia, "id">) => {
    const newMateria: Materia = {
      ...materia,
      id: Math.max(...materias.map((m) => m.id), 0) + 1,
    };
    saveMaterias([...materias, newMateria]);
  };

  const updateMateria = (id: number, updates: Partial<Materia>) => {
    const updated = materias.map((m) => (m.id === id ? { ...m, ...updates } : m));
    saveMaterias(updated);
  };

  const deleteMateria = (id: number) => {
    saveMaterias(materias.filter((m) => m.id !== id));
  };

  const getMateriaById = (id: number) => {
    return materias.find((m) => m.id === id);
  };

  const addProjetoPesquisaToMateria = (materiaId: number, projetoId: number) => {
    const materia = getMateriaById(materiaId);
    if (materia && !materia.projetoPesquisaIds.includes(projetoId)) {
      updateMateria(materiaId, {
        projetoPesquisaIds: [...materia.projetoPesquisaIds, projetoId],
      });
    }
  };

  const removeProjetoPesquisaFromMateria = (materiaId: number, projetoId: number) => {
    const materia = getMateriaById(materiaId);
    if (materia) {
      updateMateria(materiaId, {
        projetoPesquisaIds: materia.projetoPesquisaIds.filter((id) => id !== projetoId),
      });
    }
  };

  const addProjetoExtensaoToMateria = (materiaId: number, projetoId: number) => {
    const materia = getMateriaById(materiaId);
    if (materia && !materia.projetoExtensaoIds.includes(projetoId)) {
      updateMateria(materiaId, {
        projetoExtensaoIds: [...materia.projetoExtensaoIds, projetoId],
      });
    }
  };

  const removeProjetoExtensaoFromMateria = (materiaId: number, projetoId: number) => {
    const materia = getMateriaById(materiaId);
    if (materia) {
      updateMateria(materiaId, {
        projetoExtensaoIds: materia.projetoExtensaoIds.filter((id) => id !== projetoId),
      });
    }
  };

  const addProfessorPesquisaToMateria = (materiaId: number, professorId: number) => {
    const materia = getMateriaById(materiaId);
    if (materia && !materia.professorCoordenadorPesquisaIds.includes(professorId)) {
      updateMateria(materiaId, {
        professorCoordenadorPesquisaIds: [...materia.professorCoordenadorPesquisaIds, professorId],
      });
    }
  };

  const removeProfessorPesquisaFromMateria = (materiaId: number, professorId: number) => {
    const materia = getMateriaById(materiaId);
    if (materia) {
      updateMateria(materiaId, {
        professorCoordenadorPesquisaIds: materia.professorCoordenadorPesquisaIds.filter((id) => id !== professorId),
      });
    }
  };

  const addProfessorExtensaoToMateria = (materiaId: number, professorId: number) => {
    const materia = getMateriaById(materiaId);
    if (materia && !materia.professorCoordenadorExtensaoIds.includes(professorId)) {
      updateMateria(materiaId, {
        professorCoordenadorExtensaoIds: [...materia.professorCoordenadorExtensaoIds, professorId],
      });
    }
  };

  const removeProfessorExtensaoFromMateria = (materiaId: number, professorId: number) => {
    const materia = getMateriaById(materiaId);
    if (materia) {
      updateMateria(materiaId, {
        professorCoordenadorExtensaoIds: materia.professorCoordenadorExtensaoIds.filter((id) => id !== professorId),
      });
    }
  };

  return (
    <MateriasContext.Provider
      value={{
        materias,
        addMateria,
        updateMateria,
        deleteMateria,
        getMateriaById,
        addProjetoPesquisaToMateria,
        removeProjetoPesquisaFromMateria,
        addProjetoExtensaoToMateria,
        removeProjetoExtensaoFromMateria,
        addProfessorPesquisaToMateria,
        removeProfessorPesquisaFromMateria,
        addProfessorExtensaoToMateria,
        removeProfessorExtensaoFromMateria,
      }}
    >
      {children}
    </MateriasContext.Provider>
  );
}

export function useMaterias() {
  const context = useContext(MateriasContext);
  if (context === undefined) {
    throw new Error("useMaterias must be used within MateriasProvider");
  }
  return context;
}
