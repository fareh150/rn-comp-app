import ThemeCard from '@/presentation/shared/ThemeCard';
import ThemeSwitch from '@/presentation/shared/ThemeSwitch';
import ThemeView from '@/presentation/shared/ThemeView';
import { useColorScheme } from 'nativewind';
import { useEffect, useState } from 'react';
import { useColorScheme as useSystemColorScheme } from 'react-native';

//https://www.nativewind.dev/docs/api/use-color-scheme

const ThemesScreen = () => {

  const { colorScheme, setColorScheme } = useColorScheme();
  const systemColorScheme = useSystemColorScheme();

  const [darkModeSetting, setDarkModeSetting] = useState({
    darkMode: colorScheme === 'dark',
    systemMode: false,
  })

  // Detectar cambios del sistema cuando system mode está activo
  useEffect(() => {
    if (darkModeSetting.systemMode) {
      setDarkModeSetting(prev => ({
        ...prev,
        darkMode: systemColorScheme === 'dark'
      }));
    }
  }, [systemColorScheme, darkModeSetting.systemMode]);

  const setDarkMode = (value: boolean) =>
  {
    setColorScheme( value ? 'dark' : 'light' );
    setDarkModeSetting({
      darkMode: value,
      systemMode: false,
    })
  }

  const setSystemMode = (value: boolean) =>
  {
    if (value) {
      setColorScheme('system');
    }
    setDarkModeSetting({
      darkMode: value ? systemColorScheme === 'dark' : darkModeSetting.darkMode,
      systemMode: value,
    })
  }

  return (
    <ThemeView margin>
      <ThemeCard className='mt-50'>
        <ThemeSwitch 
          text='Dark Mode'
          className='mb-5'
          value={ darkModeSetting.darkMode }
          onValueChange={ setDarkMode }
        />

        <ThemeSwitch
          text='System Mode'
          className='mb-5'
          value={ darkModeSetting.systemMode }
          onValueChange={ setSystemMode }
        />
      </ThemeCard>
    </ThemeView>
  );
};
export default ThemesScreen;
