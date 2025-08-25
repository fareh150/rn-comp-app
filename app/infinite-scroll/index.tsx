import ThemeText from '@/presentation/shared/ThemeText';
import ThemeView from '@/presentation/shared/ThemeView';
import { useState } from 'react';
import { FlatList } from 'react-native';

const InfiniteScrollScreen = () => {

  const [numbers, setNumbers] = useState([1,2,3,4,5,6]);

  const loadMore = () =>
  {
    const newArray = Array.from({length:5}, (_, i) => i + numbers.length + 1);

    setTimeout(() => {
      setNumbers([...numbers, ...newArray]);
    }, 3000);
  }

  return (
    <ThemeView>
      <FlatList
        data={numbers}
        renderItem={({ item }) => (
          <ThemeText
            className='h-[250px]'
          >
            {item}
          </ThemeText>
        )}
        onEndReached={loadMore}
        keyExtractor={(item) => item.toString()}
        onEndReachedThreshold={0.6}
      />
    </ThemeView>
  );
};
export default InfiniteScrollScreen;
