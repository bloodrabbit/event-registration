import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';
import { DarkModeToggle } from '@/components/dark-mode-toggle';
import { ColorSchemeProvider, useColorScheme } from '@/contexts/color-scheme-context';

function TabLayoutInner() {
  const colorScheme = useColorScheme();
  const insets = useSafeAreaInsets();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <AppTabs />
      <View style={[styles.toggleContainer, { top: insets.top + 4, right: insets.right + 4 }]}>
        <DarkModeToggle />
      </View>
    </ThemeProvider>
  );
}

export default function TabLayout() {
  return (
    <ColorSchemeProvider>
      <TabLayoutInner />
    </ColorSchemeProvider>
  );
}

const styles = StyleSheet.create({
  toggleContainer: {
    position: 'absolute',
    zIndex: 1000,
  },
});
