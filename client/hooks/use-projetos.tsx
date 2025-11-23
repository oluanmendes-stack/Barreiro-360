import React, { createContext, useState, useContext, ReactNode } from "react";
import {
  projetosPesquisa as mockProjetosPesquisa,
  projetosExtensao as mockProjetosExtensao,
  ProjetoPesquisa,
  ProjetoExtensao,
} from "@/data/mock";

interface ProjetosContextType {
  projetosPesquisa: ProjetoPesquisa[];
  projetosExtensao: ProjetoExtensao[];
  addProjetoPesquisa: (projeto: Omit<ProjetoPesquisa, "id">) => void;
  updateProjetoPesquisa: (id: number, projeto: Partial<ProjetoPesquisa>) => void;
  deleteProjetoPesquisa: (id: number) => void;
  addProjetoExtensao: (projeto: Omit<ProjetoExtensao, "id">) => void;
  updateProjetoExtensao: (id: number, projeto: Partial<ProjetoExtensao>) => void;
  deleteProjetoExtensao: (id: number) => void;
  getProjetoPesquisaById: (id: number) => ProjetoPesquisa | undefined;
  getProjetoExtensaoById: (id: number) => ProjetoExtensao | undefined;
  getProjetosPesquisaByProfessor: (professorId: number) => ProjetoPesquisa[];
  getProjetosExtensaoByProfessor: (professorId: number) => ProjetoExtensao[];
}

const ProjetosContext = createContext<ProjetosContextType | undefined>(undefined);

export function ProjetosProvider({ children }: { children: ReactNode }) {
  const [projetosPesquisa, setProjetosPesquisa] = useState<ProjetoPesquisa[]>(() => {
    const stored = localStorage.getItem("appProjetosPesquisa");
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return mockProjetosPesquisa;
      }
    }
    return mockProjetosPesquisa;
  });

  const [projetosExtensao, setProjetosExtensao] = useState<ProjetoExtensao[]>(() => {
    const stored = localStorage.getItem("appProjetosExtensao");
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return mockProjetosExtensao;
      }
    }
    return mockProjetosExtensao;
  });

  const saveProjetosPesquisa = (newProjetos: ProjetoPesquisa[]) => {
    setProjetosPesquisa(newProjetos);
    localStorage.setItem("appProjetosPesquisa", JSON.stringify(newProjetos));
  };

  const saveProjetosExtensao = (newProjetos: ProjetoExtensao[]) => {
    setProjetosExtensao(newProjetos);
    localStorage.setItem("appProjetosExtensao", JSON.stringify(newProjetos));
  };

  const addProjetoPesquisa = (projeto: Omit<ProjetoPesquisa, "id">) => {
    const newProjeto: ProjetoPesquisa = {
      ...projeto,
      id: Math.max(...projetosPesquisa.map((p) => p.id), 0) + 1,
    };
    saveProjetosPesquisa([...projetosPesquisa, newProjeto]);
  };

  const updateProjetoPesquisa = (id: number, updates: Partial<ProjetoPesquisa>) => {
    const updated = projetosPesquisa.map((p) => (p.id === id ? { ...p, ...updates } : p));
    saveProjetosPesquisa(updated);
  };

  const deleteProjetoPesquisa = (id: number) => {
    saveProjetosPesquisa(projetosPesquisa.filter((p) => p.id !== id));
  };

  const addProjetoExtensao = (projeto: Omit<ProjetoExtensao, "id">) => {
    const newProjeto: ProjetoExtensao = {
      ...projeto,
      id: Math.max(...projetosExtensao.map((p) => p.id), 0) + 1,
    };
    saveProjetosExtensao([...projetosExtensao, newProjeto]);
  };

  const updateProjetoExtensao = (id: number, updates: Partial<ProjetoExtensao>) => {
    const updated = projetosExtensao.map((p) => (p.id === id ? { ...p, ...updates } : p));
    saveProjetosExtensao(updated);
  };

  const deleteProjetoExtensao = (id: number) => {
    saveProjetosExtensao(projetosExtensao.filter((p) => p.id !== id));
  };

  const getProjetoPesquisaById = (id: number) => {
    return projetosPesquisa.find((p) => p.id === id);
  };

  const getProjetoExtensaoById = (id: number) => {
    return projetosExtensao.find((p) => p.id === id);
  };

  const getProjetosPesquisaByProfessor = (professorId: number) => {
    return projetosPesquisa.filter((p) => p.professorCoordenadorId === professorId);
  };

  const getProjetosExtensaoByProfessor = (professorId: number) => {
    return projetosExtensao.filter((p) => p.professorCoordenadorId === professorId);
  };

  return (
    <ProjetosContext.Provider
      value={{
        projetosPesquisa,
        projetosExtensao,
        addProjetoPesquisa,
        updateProjetoPesquisa,
        deleteProjetoPesquisa,
        addProjetoExtensao,
        updateProjetoExtensao,
        deleteProjetoExtensao,
        getProjetoPesquisaById,
        getProjetoExtensaoById,
        getProjetosPesquisaByProfessor,
        getProjetosExtensaoByProfessor,
      }}
    >
      {children}
    </ProjetosContext.Provider>
  );
}

export function useProjetos() {
  const context = useContext(ProjetosContext);
  if (context === undefined) {
    throw new Error("useProjetos must be used within ProjetosProvider");
  }
  return context;
}
