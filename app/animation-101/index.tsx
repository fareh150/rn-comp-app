import ThemeButton from '@/presentation/shared/ThemeButton';
import ThemeView from '@/presentation/shared/ThemeView';

const Animation101Screen = () => {
  return (
    <ThemeView margin> 
      <ThemeButton
        className='mb-4'
        onPress={() => console.log('FadeIn')}
      >FadeIn</ThemeButton>
      <ThemeButton
        className='mb-4'
        onPress={() => console.log('FadeOut')}
      >FadeOut</ThemeButton>
    </ThemeView>
  );
};
export default Animation101Screen;
