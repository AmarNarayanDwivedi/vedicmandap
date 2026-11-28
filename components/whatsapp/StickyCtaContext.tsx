"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";

interface StickyCtaContextType {
  showStickyBar: boolean;
  setStickyBar: (show: boolean) => void;
}

const StickyCtaContext = createContext<StickyCtaContextType>({
  showStickyBar: false,
  setStickyBar: () => {},
});

export function StickyCtaProvider({ children }: { children: ReactNode }) {
  const [showStickyBar, setShowStickyBar] = useState(false);
  const setStickyBar = useCallback((show: boolean) => setShowStickyBar(show), []);
  return (
    <StickyCtaContext.Provider value={{ showStickyBar, setStickyBar }}>
      {children}
    </StickyCtaContext.Provider>
  );
}

export function useStickyCtaBar() {
  return useContext(StickyCtaContext);
}
