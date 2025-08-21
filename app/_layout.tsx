import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';

import { useThemeColor } from '@/hooks/useThemeColor';
import ThemeView from '@/presentation/shared/ThemeView';
import { Text } from 'react-native';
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
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <ThemeView className='bg-light-background dark:bg-dark-background' margin>
        <Text className='mt-10 text-2xl font-bold text-light-text dark:text-dark-text'>Hello World</Text>
      </ThemeView>
      {/* <Stack>
      </Stack> */}
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
