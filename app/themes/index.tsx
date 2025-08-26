import { useThemeChangerContext } from '@/presentation/context/ThemeChangerContext';
import ThemeCard from '@/presentation/shared/ThemeCard';
import ThemeSwitch from '@/presentation/shared/ThemeSwitch';
import ThemeView from '@/presentation/shared/ThemeView';
import { useState } from 'react';

//https://www.nativewind.dev/docs/api/use-color-scheme

const ThemesScreen = () => {
const { toggleTheme, currentTheme, setSystemTheme, isSystemTheme } = useThemeChangerContext();

  const [darkModeSetting, setDarkModeSetting] = useState({
    darkMode: currentTheme === 'dark',
    systemMode: isSystemTheme,
  })

  const setDarkMode = (value: boolean) =>
  {
    toggleTheme();
    setDarkModeSetting({
      darkMode: value,
      systemMode: false,
    })
  }

  const setSystemMode = (value: boolean) =>
  {
    if (value)
    {
      setSystemTheme();
    }
    setDarkModeSetting({
      darkMode: darkModeSetting.darkMode,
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
