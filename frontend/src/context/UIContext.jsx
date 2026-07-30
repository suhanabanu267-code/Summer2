import { createContext, useContext, useState } from "react";

const UIContext = createContext();

export function UIProvider({ children }) {
  const [showLoginPopup, setShowLoginPopup] = useState(false);

  const openLoginPopup = () => setShowLoginPopup(true);

  const closeLoginPopup = () => setShowLoginPopup(false);

  return (
    <UIContext.Provider
      value={{
        showLoginPopup,
        openLoginPopup,
        closeLoginPopup,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  return useContext(UIContext);
}