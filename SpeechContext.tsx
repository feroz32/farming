import { createContext, useContext, useState, ReactNode } from "react";

type SpeechContextType = {
  language: string;
  setLanguage: (lang: string) => void;
  speak: (text: string) => void;
};

const SpeechContext = createContext<SpeechContextType | null>(null);

export const SpeechProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState("en-IN");

  const speak = (text: string) => {
    if (!text) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    utterance.rate = 0.9;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  return (
    <SpeechContext.Provider value={{ language, setLanguage, speak }}>
      {children}
    </SpeechContext.Provider>
  );
};

export const useSpeech = () => {
  const ctx = useContext(SpeechContext);
  if (!ctx) throw new Error("useSpeech must be inside SpeechProvider");
  return ctx;
};