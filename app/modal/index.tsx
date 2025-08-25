import ThemeView from '@/presentation/shared/ThemeView';
import { Link } from 'expo-router';
import { Text } from 'react-native';

const ModalScreen = () => {
  return (
    <ThemeView>
      <Link asChild href="/modal/modal-window" className='mx-4'>
        <Text className='text-light-text dark:text-dark-text my-2 text-xl'>
          Open Modal
        </Text>
      </Link>
    </ThemeView>
  );
};
export default ModalScreen;
