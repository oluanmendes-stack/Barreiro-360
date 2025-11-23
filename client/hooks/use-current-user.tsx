import React, { createContext, useState, useContext, ReactNode } from "react";
import { usuarios } from "@/data/mock";

export type CurrentUser = (typeof usuarios)[number] | null;

interface UserContextType {
  currentUser: CurrentUser;
  setCurrentUser: (user: CurrentUser) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<CurrentUser>(() => {
    const stored = localStorage.getItem("currentUser");
    if (stored) {
      return usuarios.find((u) => u.email === stored) || null;
    }
    return null;
  });

  const handleSetCurrentUser = (user: CurrentUser) => {
    setCurrentUser(user);
    if (user) {
      localStorage.setItem("currentUser", user.email);
    } else {
      localStorage.removeItem("currentUser");
    }
  };

  return (
    <UserContext.Provider value={{ currentUser, setCurrentUser: handleSetCurrentUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useCurrentUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useCurrentUser must be used within UserProvider");
  }
  return context;
}
