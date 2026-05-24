import React, { createContext, useContext, useState, useCallback } from "react";

const AIContext = createContext();

export const AI_STAGES = {
  IDLE: "IDLE",
  GOOGLE_PRIMARY: "GOOGLE_PRIMARY",
  GOOGLE_FALLBACK: "GOOGLE_FALLBACK",
  OPENROUTER_FALLBACK: "OPENROUTER_FALLBACK",
  SUCCESS: "SUCCESS",
  ERROR: "ERROR",
};

export function AIProvider({ children }) {
  const [aiStage, setAiStage] = useState(AI_STAGES.IDLE);
  const [globalError, setGlobalError] = useState(null);

  const reportStage = useCallback((stage) => {
    setAiStage(stage);
    if (stage === AI_STAGES.ERROR) {
      // Keep error state for a bit or until cleared
    }
  }, []);

  const clearError = useCallback(() => {
    setGlobalError(null);
    setAiStage(AI_STAGES.IDLE);
  }, []);

  const reportError = useCallback((error) => {
    setGlobalError(error);
    setAiStage(AI_STAGES.ERROR);
  }, []);

  return (
    <AIContext.Provider
      value={{
        aiStage,
        setAiStage: reportStage,
        globalError,
        reportError,
        clearError,
      }}
    >
      {children}
    </AIContext.Provider>
  );
}

export function useAI() {
  const context = useContext(AIContext);
  if (!context) {
    throw new Error("useAI must be used within an AIProvider");
  }
  return context;
}
