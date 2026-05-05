import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet } from 'react-native';

import { useColorScheme, useToggleColorScheme } from '@/contexts/color-scheme-context';
import { useTheme } from '@/hooks/use-theme';

export function DarkModeToggle() {
  const toggle = useToggleColorScheme();
  const isDark = useColorScheme() === 'dark';
  const theme = useTheme();

  return (
    <Pressable
      onPress={toggle}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      accessibilityLabel={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      accessibilityRole="button"
    >
      <SymbolView
        name={
          isDark
            ? { ios: 'sun.max.fill', android: 'light_mode', web: 'light_mode' }
            : { ios: 'moon.fill', android: 'dark_mode', web: 'dark_mode' }
        }
        tintColor={theme.text}
        size={22}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 10,
    borderRadius: 20,
  },
  pressed: {
    opacity: 0.6,
  },
});
