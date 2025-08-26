import { useFonts } from 'expo-font';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';

import { allRoutes } from '@/constants/Routes';
import { useThemeColor } from '@/hooks/useThemeColor';
import { ThemeChangerProvider } from '@/presentation/context/ThemeChangerContext';
import { Stack } from 'expo-router';
import '../global.css';

export default function RootLayout() {
  const backgroundColor = useThemeColor({
    // light: 'white', // sets the color for light mode, overriding the value below
    // dark: 'blue', // sets the color for dark mode
  }, 'background') // This will use the colors defined in constants/Colors.ts
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <GestureHandlerRootView style={{ backgroundColor: backgroundColor, flex: 1 }}>
      <ThemeChangerProvider>
      {/* <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}> */}
        <Stack
          screenOptions={{
            headerShadowVisible: false,
            contentStyle: { backgroundColor: backgroundColor },
            headerStyle: { backgroundColor: backgroundColor },
          }}
        >
          <Stack.Screen
            name="index"
            options={{
              title: '',
            }}
          />
          {
            allRoutes.map((route) => (
              <Stack.Screen
                key={route.name}
                name={route.name}
                options={{
                  title: route.title,
                  headerShown: !route.title.includes('Slides')
                }}
              />
            ))
          }
        </Stack>
      {/* </ThemeProvider> */}
      </ThemeChangerProvider>
    </GestureHandlerRootView>
  );
}
