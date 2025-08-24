import ThemeButton from '@/presentation/shared/ThemeButton';
import ThemeView from '@/presentation/shared/ThemeView';
import { View } from 'react-native';

const Animation101Screen = () => {
  return (
    <ThemeView
      margin
      className='justify-center items-center flex-1'
    > 

      <View 
        className='bg-light-secondary dark:bg-dark-secondary rounded-xl'
        style= {{
          height: 150,
          width: 150,
        }}
      />

      <ThemeButton
        className='my-5'
        onPress={() => console.log('FadeIn')}
      >FadeIn</ThemeButton>
      <ThemeButton
        className='my-5'
        onPress={() => console.log('FadeOut')}
      >FadeOut</ThemeButton>
    </ThemeView>
  );
};
export default Animation101Screen;
