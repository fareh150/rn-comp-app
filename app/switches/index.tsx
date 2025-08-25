import ThemeCard from '@/presentation/shared/ThemeCard';
import ThemeSwitch from '@/presentation/shared/ThemeSwitch';
import ThemeView from '@/presentation/shared/ThemeView';
import { useState } from 'react';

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
        <ThemeSwitch
          text="Activo"
          value={state.isActive}
          onValueChange={(value) => setState({...state, isActive: value})}
          className='mb-4'
        />
        <ThemeSwitch
          text="Hambriento"
          value={state.isHungry}
          onValueChange={(value) => setState({...state, isHungry: value})}
          className='mb-4'
        />
        <ThemeSwitch
          text="Feliz"
          value={state.isHappy}
          onValueChange={(value) => setState({...state, isHappy: value})}
          className='mb-4'
        />
      </ThemeCard>
      
    </ThemeView>
  );
};
export default Switches;