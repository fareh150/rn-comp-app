import { Colors } from '@/constants/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { useColorScheme } from "nativewind";
import { createContext, PropsWithChildren, useContext, useEffect, useState } from "react";

interface ThemeChangerContextType {
    currentTheme: 'light' | 'dark';
    isSystemTheme: boolean;

    bgColor: string;

    toggleTheme: () => void;
    setSystemTheme: () => void;
    disableSystemTheme: () => void;
}

const ThemeChangerContext =  createContext( {} as ThemeChangerContextType );

// custom Hook para acceder al themeChangerContext
export const useThemeChangerContext = () =>
{
    const themeChanger = useContext( ThemeChangerContext );
    return themeChanger;
}

// Provider
export const ThemeChangerProvider = ({ children }: PropsWithChildren) =>
{

    const {colorScheme, setColorScheme} = useColorScheme();

    const [isDarkMode, setIsDarkMode] = useState(colorScheme === 'dark');
    const [isSystemThemeEnabled, setIsSystemThemeEnabled] = useState(true);

    const currentTheme = isSystemThemeEnabled
    ? (colorScheme ?? 'light')
    : (isDarkMode ? 'dark' : 'light');

    const backgroundColor = currentTheme === 'dark'
    ?   Colors.dark.background
    :   Colors.light.background;

    useEffect(() => {
      AsyncStorage.getItem('selected-theme').then((theme) =>
    {
        if (!theme) return;
        setIsDarkMode( theme === 'dark' );
        setIsSystemThemeEnabled( theme === 'system' );
        setColorScheme( theme as 'light' | 'dark' | 'system' );
    })
    }, [setColorScheme])
    

    return (
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <ThemeChangerContext.Provider
            value={{
                currentTheme: currentTheme ?? 'light',
                isSystemTheme: isSystemThemeEnabled,
                bgColor: backgroundColor,
                toggleTheme: async() => {
                    // Usar el tema actual real (considerando system mode)
                    const currentRealTheme = currentTheme === 'dark';
                    const newDarkMode = !currentRealTheme;
                    setIsDarkMode( newDarkMode );
                    setColorScheme( newDarkMode ? 'dark' : 'light' );
                    setIsSystemThemeEnabled( false );
                    await AsyncStorage.setItem('selected-theme', newDarkMode ? 'dark' : 'light');
                },
                setSystemTheme: async() => {
                    setIsSystemThemeEnabled( true );
                    setColorScheme( 'system' );
                    await AsyncStorage.setItem('selected-theme', 'system');
                },
                disableSystemTheme: async() => {
                    // Mantener tema actual, solo desactivar system mode
                    setIsSystemThemeEnabled( false );
                    const keepCurrentTheme = currentTheme === 'dark';
                    setIsDarkMode( keepCurrentTheme );
                    setColorScheme( keepCurrentTheme ? 'dark' : 'light' );
                    await AsyncStorage.setItem('selected-theme', keepCurrentTheme ? 'dark' : 'light');
                },
            }}
        >
            { children }
        </ThemeChangerContext.Provider>
        </ThemeProvider>
    )
}