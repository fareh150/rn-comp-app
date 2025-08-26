import { useThemeChangerContext } from '@/presentation/context/ThemeChangerContext';
import ThemeCard from '@/presentation/shared/ThemeCard';
import ThemeSwitch from '@/presentation/shared/ThemeSwitch';
import ThemeView from '@/presentation/shared/ThemeView';

//https://www.nativewind.dev/docs/api/use-color-scheme

const ThemesScreen = () => {
const { toggleTheme, currentTheme, setSystemTheme, isSystemTheme, disableSystemTheme } = useThemeChangerContext();

  const setDarkMode = () => {
    // Solo cambiar tema (y desactivar system mode)
    toggleTheme();
  }

  const setSystemMode = (value: boolean) => {
    if (value) {
      setSystemTheme();
    } else {
      disableSystemTheme(); // Solo desactivar, mantener tema actual
    }
  }

  return (
    <ThemeView margin>
      <ThemeCard className='mt-50'>
        <ThemeSwitch 
          text='Dark Mode'
          className='mb-5'
          value={ currentTheme === 'dark' }
          onValueChange={ setDarkMode }
        />

        <ThemeSwitch
          text='System Mode'
          className='mb-5'
          value={ isSystemTheme }
          onValueChange={ setSystemMode }
        />
      </ThemeCard>
    </ThemeView>
  );
};
export default ThemesScreen;
