import ThemeCard from '@/presentation/shared/ThemeCard';
import ThemeSwitch from '@/presentation/shared/ThemeSwitch';
import ThemeView from '@/presentation/shared/ThemeView';
import { useState } from 'react';
//import { useColorScheme } from 'react-native';
import { useColorScheme } from 'nativewind';

//https://www.nativewind.dev/docs/api/use-color-scheme

const ThemesScreen = () => {

  const { colorScheme, setColorScheme } = useColorScheme();

  const [darkModeSetting, setDarkModeSetting] = useState({
    darkMode: theme === 'dark',
    systemMode: false,
  })

  const setDarkMode = (value: boolean) =>
  {
    setDarkModeSetting({
      darkMode: value,
      systemMode: false,
    })
  }

  const setSystemMode = (value: boolean) =>
  {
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
