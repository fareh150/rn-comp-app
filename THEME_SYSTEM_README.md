# 🎨 Sistema de Temas React Native + NativeWind

Un sistema completo de gestión de temas con soporte para **modo oscuro**, **modo sistema** y **persistencia local**. Compatible con React Native, Expo y NativeWind.

## ✨ Características

- 🌙 **Modo Oscuro/Claro** manual
- 🔄 **Modo Sistema** (sigue automáticamente al dispositivo)
- 💾 **Persistencia** con AsyncStorage
- ⚡ **Cambios instantáneos** sin reiniciar app
- 🎛️ **Switches intuitivos** para control de usuario
- 📱 **Cross-platform** (iOS/Android)

---

## 📦 Instalación

### 1. Dependencias requeridas

```bash
npm install @react-native-async-storage/async-storage
npm install @react-navigation/native
npm install nativewind
npm install tailwindcss
```

### 2. Para Expo:

```bash
npx expo install @react-native-async-storage/async-storage
```

---

## 🚀 Implementación Paso a Paso

### Paso 1: Crear el Context de Temas

Crea el archivo `presentation/context/ThemeChangerContext.tsx`:

```tsx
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

const ThemeChangerContext = createContext({} as ThemeChangerContextType);

// Hook personalizado
export const useThemeChangerContext = () => {
    const themeChanger = useContext(ThemeChangerContext);
    return themeChanger;
}

// Provider
export const ThemeChangerProvider = ({ children }: PropsWithChildren) => {
    const { colorScheme, setColorScheme } = useColorScheme();
    const [isDarkMode, setIsDarkMode] = useState(colorScheme === 'dark');
    const [isSystemThemeEnabled, setIsSystemThemeEnabled] = useState(true);

    const currentTheme = isSystemThemeEnabled
        ? (colorScheme ?? 'light')
        : (isDarkMode ? 'dark' : 'light');

    const backgroundColor = currentTheme === 'dark'
        ? Colors.dark.background
        : Colors.light.background;

    // Cargar preferencias al iniciar
    useEffect(() => {
        AsyncStorage.getItem('selected-theme').then((theme) => {
            if (!theme) return;
            setIsDarkMode(theme === 'dark');
            setIsSystemThemeEnabled(theme === 'system');
            setColorScheme(theme as 'light' | 'dark' | 'system');
        })
    }, [setColorScheme])

    return (
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
            <ThemeChangerContext.Provider
                value={{
                    currentTheme: currentTheme ?? 'light',
                    isSystemTheme: isSystemThemeEnabled,
                    bgColor: backgroundColor,
                    toggleTheme: async () => {
                        // Usar el tema actual real (considerando system mode)
                        const currentRealTheme = currentTheme === 'dark';
                        const newDarkMode = !currentRealTheme;
                        setIsDarkMode(newDarkMode);
                        setColorScheme(newDarkMode ? 'dark' : 'light');
                        setIsSystemThemeEnabled(false);
                        await AsyncStorage.setItem('selected-theme', newDarkMode ? 'dark' : 'light');
                    },
                    setSystemTheme: async () => {
                        setIsSystemThemeEnabled(true);
                        setColorScheme('system');
                        await AsyncStorage.setItem('selected-theme', 'system');
                    },
                    disableSystemTheme: async () => {
                        // Mantener tema actual, solo desactivar system mode
                        setIsSystemThemeEnabled(false);
                        const keepCurrentTheme = currentTheme === 'dark';
                        setIsDarkMode(keepCurrentTheme);
                        setColorScheme(keepCurrentTheme ? 'dark' : 'light');
                        await AsyncStorage.setItem('selected-theme', keepCurrentTheme ? 'dark' : 'light');
                    },
                }}
            >
                {children}
            </ThemeChangerContext.Provider>
        </ThemeProvider>
    )
}
```

### Paso 2: Configurar el Layout Principal

En tu `_layout.tsx`:

```tsx
import { ThemeChangerProvider } from '@/presentation/context/ThemeChangerContext';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Stack } from 'expo-router';
import '../global.css';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeChangerProvider>
        <Stack>
          {/* Tus screens aquí */}
        </Stack>
      </ThemeChangerProvider>
    </GestureHandlerRootView>
  );
}
```

### Paso 3: Crear Pantalla de Configuración

Crea `app/themes/index.tsx`:

```tsx
import { useThemeChangerContext } from '@/presentation/context/ThemeChangerContext';
import ThemeCard from '@/presentation/shared/ThemeCard';
import ThemeSwitch from '@/presentation/shared/ThemeSwitch';
import ThemeView from '@/presentation/shared/ThemeView';

const ThemesScreen = () => {
    const { currentTheme, isSystemTheme, toggleTheme, setSystemTheme, disableSystemTheme } = useThemeChangerContext();

    const setDarkMode = () => {
        toggleTheme(); // Cambia tema y desactiva system mode
    }

    const setSystemMode = (value: boolean) => {
        if (value) {
            setSystemTheme(); // Activa system mode
        } else {
            disableSystemTheme(); // Solo desactiva, mantiene tema actual
        }
    }

    return (
        <ThemeView margin>
            <ThemeCard className='mt-50'>
                <ThemeSwitch 
                    text='Dark Mode'
                    className='mb-5'
                    value={currentTheme === 'dark'}
                    onValueChange={setDarkMode}
                />
                <ThemeSwitch
                    text='System Mode'
                    className='mb-5'
                    value={isSystemTheme}
                    onValueChange={setSystemMode}
                />
            </ThemeCard>
        </ThemeView>
    );
};

export default ThemesScreen;
```

### Paso 4: Configurar Colors (constants/Colors.ts)

```tsx
const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },
};
```

---

## 🎛️ Componentes de UI

### ThemeSwitch Component

```tsx
import { Switch, Text, View } from 'react-native';

interface Props {
    text: string;
    value: boolean;
    onValueChange: (value: boolean) => void;
    className?: string;
}

const ThemeSwitch = ({ text, value, onValueChange, className }: Props) => {
    return (
        <View className={`flex-row justify-between items-center p-4 ${className}`}>
            <Text className="text-lg">{text}</Text>
            <Switch
                value={value}
                onValueChange={onValueChange}
            />
        </View>
    );
};

export default ThemeSwitch;
```

### ThemeView Component

```tsx
import { useThemeColor } from '@/hooks/useThemeColor';
import { View, ViewProps } from 'react-native';

interface Props extends ViewProps {
    className?: string;
    margin?: boolean;
    safe?: boolean;
    bgColor?: string;
}

const ThemeView = ({ style, className, margin = false, bgColor, children, ...props }: Props) => {
    const defaultBackgroundColor = useThemeColor({}, 'background');
    const backgroundColor = bgColor ?? defaultBackgroundColor;

    return (
        <View 
            style={[
                {
                    backgroundColor: backgroundColor,
                    flex: 1,
                    marginHorizontal: margin ? 10 : 0,
                },
                style,
            ]}
            className={className}
            {...props}
        >
            {children}
        </View>
    );
};

export default ThemeView;
```

---

## 📱 Uso en Componentes

### Obtener tema actual:

```tsx
import { useThemeChangerContext } from '@/presentation/context/ThemeChangerContext';

const MyComponent = () => {
    const { currentTheme, isSystemTheme } = useThemeChangerContext();
    
    return (
        <View style={{ 
            backgroundColor: currentTheme === 'dark' ? '#000' : '#fff' 
        }}>
            <Text>Tema actual: {currentTheme}</Text>
            <Text>Siguiendo sistema: {isSystemTheme ? 'Sí' : 'No'}</Text>
        </View>
    );
};
```

### Cambiar tema programáticamente:

```tsx
const { toggleTheme, setSystemTheme } = useThemeChangerContext();

// Cambiar tema manualmente
const handleToggle = () => toggleTheme();

// Activar modo sistema
const handleSystemMode = () => setSystemTheme();
```

---

## 🔧 Configuración Adicional

### babel.config.js

```javascript
module.exports = function (api) {
    api.cache(true);
    return {
        presets: [
            ["babel-preset-expo", { jsxImportSource: "nativewind" }]
        ],
        plugins: ["nativewind/babel"],
    };
};
```

### tailwind.config.js

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{js,jsx,ts,tsx}",
        "./presentation/**/*.{js,jsx,ts,tsx}",
    ],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {},
    },
    plugins: [],
}
```

---

## 🎯 Lógica del Sistema

### Comportamiento de los Switches:

| Switch | Estado Inicial | Acción | Resultado |
|--------|---------------|--------|-----------|
| Dark Mode | `false` (Light) | ON | Activa Dark Mode + Desactiva System Mode |
| Dark Mode | `true` (Dark) | OFF | Activa Light Mode + Desactiva System Mode |
| System Mode | `false` | ON | Activa System Mode (sigue al dispositivo) |
| System Mode | `true` | OFF | Desactiva System Mode (mantiene tema actual) |

### Persistencia:

- **`'light'`**: Modo claro manual
- **`'dark'`**: Modo oscuro manual  
- **`'system'`**: Sigue al sistema operativo

---

## 🛠️ Debugging

### Ver datos guardados:

```typescript
// En React Native Debugger o console
AsyncStorage.getItem('selected-theme').then(console.log);
```

### Limpiar datos (testing):

```typescript
AsyncStorage.removeItem('selected-theme');
```

---

## ✅ Checklist de Implementación

- [ ] Instalar dependencias
- [ ] Crear ThemeChangerContext
- [ ] Configurar _layout.tsx
- [ ] Crear componentes de UI
- [ ] Configurar Colors.ts
- [ ] Configurar babel.config.js
- [ ] Configurar tailwind.config.js
- [ ] Crear pantalla de configuración
- [ ] Probar en dispositivos iOS/Android

---

## 📝 Notas Importantes

- **AsyncStorage** es asíncrono, siempre usar `await`
- **System Mode** detecta cambios automáticamente del dispositivo
- **NativeWind** requiere configuración específica en babel
- Los **colores** deben definirse en `constants/Colors.ts`
- **Cross-platform**: Funciona igual en iOS y Android

---

## 🚀 ¡Listo!

Tu sistema de temas está completo. Los usuarios pueden:

1. **Cambiar entre claro/oscuro** manualmente
2. **Seguir el tema del sistema** automáticamente  
3. **Combinar ambos modos** según sus preferencias
4. **Mantener configuración** entre sesiones

¡Disfruta de tu sistema de temas profesional! 🎨
