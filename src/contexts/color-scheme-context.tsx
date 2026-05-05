import React, { createContext, useCallback, useContext, useState } from 'react';
import { useColorScheme as useSystemColorScheme } from 'react-native';

type ColorScheme = 'light' | 'dark';

type ColorSchemeContextValue = {
  colorScheme: ColorScheme;
  toggleColorScheme: () => void;
};

const ColorSchemeContext = createContext<ColorSchemeContextValue>({
  colorScheme: 'light',
  toggleColorScheme: () => {},
});

export function ColorSchemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useSystemColorScheme();
  const resolved = systemScheme === 'dark' ? 'dark' : 'light';
  const [override, setOverride] = useState<ColorScheme | null>(null);
  const colorScheme = override ?? resolved;

  const toggleColorScheme = useCallback(() => {
    setOverride(current => {
      const effective = current ?? resolved;
      return effective === 'dark' ? 'light' : 'dark';
    });
  }, [resolved]);

  return (
    <ColorSchemeContext.Provider value={{ colorScheme, toggleColorScheme }}>
      {children}
    </ColorSchemeContext.Provider>
  );
}

export function useColorScheme(): ColorScheme {
  return useContext(ColorSchemeContext).colorScheme;
}

export function useToggleColorScheme(): () => void {
  return useContext(ColorSchemeContext).toggleColorScheme;
}
