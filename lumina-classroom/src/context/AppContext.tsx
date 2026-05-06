/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Student = {
  id: number;
  name: string;
  email: string;
  username: string;
  isOnline: boolean;
};

export type Message = {
  id: string;
  text: string;
  sender: string;
  timestamp: string;
};

export type Theme = 'light' | 'dark' | 'blueLight';

type AppContextType = {
  students: Student[];
  setStudents: (students: Student[]) => void;
  messages: Message[];
  addMessage: (text: string, sender: string) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  error: string | null;
  setError: (error: string | null) => void;
  isPremium: boolean;
setIsPremium: (premium: boolean) => void;

compactSidebar: boolean;
setCompactSidebar: (value: boolean) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>([]);
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('chat_messages');
    return saved ? JSON.parse(saved) : [];
  });
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem('theme') as Theme) || 'dark';
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPremium, setIsPremium] = useState(() => {
  return localStorage.getItem('is_premium') === 'true';
});

const [compactSidebar, setCompactSidebar] = useState(() => {
  return localStorage.getItem('compact_sidebar') === 'true';
});
  

  useEffect(() => {
    localStorage.setItem('chat_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    const root = document.documentElement;
    root.classList.remove('light', 'dark', 'blue-light');
    
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'blueLight') {
      root.classList.add('blue-light');
    } else {
      root.classList.add('light');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('is_premium', isPremium.toString());
  }, [isPremium]);

  useEffect(() => {
  localStorage.setItem('compact_sidebar', compactSidebar.toString());
}, [compactSidebar]);

  const addMessage = (text: string, sender: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      if (prev === 'light') return 'dark';
      if (prev === 'dark') return 'blueLight';
      return 'light';
    });
  };

  return (
    <AppContext.Provider
      value={{
        students,
        setStudents,
        messages,
        addMessage,
        theme,
        setTheme,
        toggleTheme,
        isLoading,
        setIsLoading,
        error,
        setError,
        isPremium,
        setIsPremium,
        compactSidebar,
        setCompactSidebar,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
