import React, { createContext, useState, useContext, ReactNode } from "react";
import { eventos as mockEventos, Status } from "@/data/mock";

export interface Evento {
  id: number;
  titulo: string;
  data: string;
  responsavel: string;
  status: Status;
  local: string;
  curso: string;
  tipoEvento: string;
  link?: string | null;
  documento?: string | null;
  imagem?: string | null;
  anexos?: string[];
}

interface EventsContextType {
  eventos: Evento[];
  addEvento: (evento: Omit<Evento, "id">) => void;
  updateEvento: (id: number, evento: Partial<Evento>) => void;
  deleteEvento: (id: number) => void;
}

const EventsContext = createContext<EventsContextType | undefined>(undefined);

export function EventsProvider({ children }: { children: ReactNode }) {
  const [eventos, setEventos] = useState<Evento[]>(() => {
    const stored = localStorage.getItem("appEventos");
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return mockEventos;
      }
    }
    return mockEventos;
  });

  const saveEventos = (newEventos: Evento[]) => {
    setEventos(newEventos);
    localStorage.setItem("appEventos", JSON.stringify(newEventos));
  };

  const addEvento = (evento: Omit<Evento, "id">) => {
    const newEvento: Evento = {
      ...evento,
      id: Math.max(...eventos.map((e) => e.id), 0) + 1,
    };
    saveEventos([...eventos, newEvento]);
  };

  const updateEvento = (id: number, updates: Partial<Evento>) => {
    const updated = eventos.map((e) => (e.id === id ? { ...e, ...updates } : e));
    saveEventos(updated);
  };

  const deleteEvento = (id: number) => {
    saveEventos(eventos.filter((e) => e.id !== id));
  };

  return (
    <EventsContext.Provider value={{ eventos, addEvento, updateEvento, deleteEvento }}>
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const context = useContext(EventsContext);
  if (context === undefined) {
    throw new Error("useEvents must be used within EventsProvider");
  }
  return context;
}
