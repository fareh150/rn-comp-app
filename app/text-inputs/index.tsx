import ThemeCard from '@/presentation/shared/ThemeCard';
import ThemedTextInput from '@/presentation/shared/ThemedTextInput';
import ThemeText from '@/presentation/shared/ThemeText';
import ThemeView from '@/presentation/shared/ThemeView';
import { useState } from 'react';

const TextInputsScreen = () => {

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
  })

  return (
    <ThemeView margin>
      <ThemeCard className='mb-4'>
        <ThemedTextInput
          placeholder='Nombre Completo'
          autoCapitalize='words'
          autoCorrect={false}
          // autoComplete='name'
          onChangeText={(text) => setForm({ ...form, name: text})}
        />
      </ThemeCard>
      

      <ThemeCard>
        <ThemeText>
          {JSON.stringify(form, null, 2)}
        </ThemeText>
      </ThemeCard>
    </ThemeView>
  );
};
export default TextInputsScreen;
