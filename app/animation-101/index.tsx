import ThemeButton from '@/presentation/shared/ThemeButton';
import ThemeView from '@/presentation/shared/ThemeView';
import { useRef } from 'react';
import { Animated } from 'react-native';

const Animation101Screen = () => {

  const animatedOpacity = useRef(new Animated.Value(0)).current;

  const fadeIn = () =>
  {
    Animated.timing( animatedOpacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }

  const fadeOut = () =>
  {
    Animated.timing( animatedOpacity, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }

  return (
    <ThemeView
      margin
      className='justify-center items-center flex-1'
    > 

      <Animated.View
        className='bg-light-secondary dark:bg-dark-secondary rounded-xl'
        style={{
          height: 150,
          width: 150,
          opacity: animatedOpacity,
        }}
      />

      <ThemeButton
        className='my-5'
        onPress={fadeIn}
      >FadeIn</ThemeButton>
      <ThemeButton
        className='my-5'
        onPress={fadeOut}
      >FadeOut</ThemeButton>
    </ThemeView>
  );
};
export default Animation101Screen;
