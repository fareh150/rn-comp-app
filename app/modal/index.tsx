import ThemeButton from '@/presentation/shared/ThemeButton';
import ThemeView from '@/presentation/shared/ThemeView';
import { Link, router } from 'expo-router';
import { Text } from 'react-native';

const ModalScreen = () => {
  return (
    <ThemeView>
      <Link asChild href="/modal/modal-window" className='mx-4'>
        <Text className='text-light-text dark:text-dark-text my-2 text-xl'>
          Open Modal
        </Text>
      </Link>

      <ThemeButton
        className='mx-4'
        onPress={() => {router.push('/modal/modal-window')}}
      >
        Abrir Modal
      </ThemeButton>
    </ThemeView>
  );
};
export default ModalScreen;
