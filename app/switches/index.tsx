import ThemeCard from '@/presentation/shared/ThemeCard';
import ThemeView from '@/presentation/shared/ThemeView';
import { useState } from 'react';
import { Switch } from 'react-native';

//https://reactnative.dev/docs/switch

const Switches = () => {
  const [state, setState] = useState({
    isActive: true,
    isHungry: false,
    isHappy: true,
  })
  return (
    <ThemeView margin className='mt-2'>
      <ThemeCard>
        <Switch
          trackColor={{false: '#767577', true: '#81b0ff'}}
          thumbColor={state.isActive ? '#f5dd4b' : '#f4f3f4'}
          ios_backgroundColor="#3e3e3e"
          onValueChange={ (value) => setState({...state, isActive: value}) }
          value={state.isActive}
        />
        
      </ThemeCard>
      
    </ThemeView>
  );
};
export default Switches;