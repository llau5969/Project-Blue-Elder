import React, { useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold, useFonts } from '@expo-google-fonts/inter';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { AppProvider, useApp } from '@/context/AppContext';
import { useColors } from '@/hooks/useColors';
import { RemindersProvider } from '@/context/RemindersContext';
import { ft } from '@/lib/features';
import { at } from '@/lib/assistantCopy';
import { hg } from '@/lib/healthGuideCopy';
import { mg } from '@/lib/measurementGuideCopy';

SplashScreen.preventAutoHideAsync();
const queryClient = new QueryClient();

function RootLayoutNav() {
  const c = useColors();
  const { t, fs, lang } = useApp();
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerBackTitle: t('backHome'),
          headerStyle: { backgroundColor: c.background },
          headerTintColor: c.primary,
          headerTitleStyle: { fontFamily: 'Inter_700Bold', fontSize: fs(19), color: c.deep },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: c.background },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="resource/[id]" options={{ title: '' }} />
        <Stack.Screen name="saved" options={{ title: t('saved') }} />
        <Stack.Screen name="help" options={{ title: t('help') }} />
        <Stack.Screen name="healthcare" options={{ title: t('healthcare') }} />
        <Stack.Screen name="reminders" options={{ title: ft('reminders', lang) }} />
        <Stack.Screen name="recipes" options={{ title: ft('recipes', lang) }} />
        <Stack.Screen name="recipe/[id]" options={{ title: '' }} />
        <Stack.Screen name="assistant" options={{ title: at('title', lang) }} />
        <Stack.Screen name="health-guide" options={{ title: hg('title', lang) }} />
        <Stack.Screen name="measurement-guide" options={{ title: mg('title', lang) }} />
        <Stack.Screen name="tutorial" options={{ title: ft('tutorialTitle', lang) }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({ Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold });
  useEffect(() => {
    if (fontsLoaded || fontError) SplashScreen.hideAsync();
  }, [fontsLoaded, fontError]);
  if (!fontsLoaded && !fontError) return null;
  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <AppProvider>
            <RemindersProvider>
            <GestureHandlerRootView>
              <KeyboardProvider>
                <RootLayoutNav />
              </KeyboardProvider>
            </GestureHandlerRootView>
            </RemindersProvider>
          </AppProvider>
        </QueryClientProvider>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}
