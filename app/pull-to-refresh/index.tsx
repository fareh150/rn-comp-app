import ThemeText from '@/presentation/shared/ThemeText';
import ThemeView from '@/presentation/shared/ThemeView';
import { ScrollView } from 'react-native';

const PullToRefreshScreen = () => {
  return (
    <ScrollView>
      <ThemeView margin>
        <ThemeText>PullToRefreshScreen</ThemeText>
      </ThemeView>
    </ScrollView>
  );
};
export default PullToRefreshScreen;
