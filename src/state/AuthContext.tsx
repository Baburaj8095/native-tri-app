import React, {createContext, useContext, useMemo, useState} from 'react';

type AuthContextValue = {
  token: string | null;
  saveToken: (token: string) => Promise<void>;
  clearToken: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [token, setToken] = useState<string | null>(null);

  const saveToken = async (newToken: string) => {
    setToken(newToken);
  };

  const clearToken = async () => {
    setToken(null);
  };

  const value = useMemo(() => ({token, saveToken, clearToken}), [token]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};