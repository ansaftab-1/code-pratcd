import { createContext, useState, type ReactNode } from "react";

interface AppContextType {
  userName: string;
  setUserName: (name: string) => void;
}

// Provide a default value matching the shape of the interface
export const AppContext = createContext<AppContextType>({
  userName: "Guest",
  setUserName: () => {},
});

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [userName, setUserName] = useState("Guest");

  return (
    <AppContext.Provider value={{ userName, setUserName }}>
      {children}
    </AppContext.Provider>
  );
};
