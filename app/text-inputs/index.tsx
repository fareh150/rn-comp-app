import ThemeCard from '@/presentation/shared/ThemeCard';
import ThemedTextInput from '@/presentation/shared/ThemedTextInput';
import ThemeText from '@/presentation/shared/ThemeText';
import ThemeView from '@/presentation/shared/ThemeView';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';

const TextInputsScreen = () => {

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
  })

  const isIOS = Platform.OS === 'ios';

  return (
    <KeyboardAvoidingView
      behavior={isIOS ? 'padding' : undefined}
      style={{ flex: 1 }}
      keyboardVerticalOffset={isIOS ? 88 : 0}
    >
    <ScrollView>
      <ThemeView margin>
        <ThemeCard className="mb-4">
          <ThemedTextInput
            placeholder="Nombre Completo"
            autoCapitalize="words"
            autoCorrect={false}
            onChangeText={(text) => setForm({ ...form, name: text })}
          />
          <ThemedTextInput
            placeholder="Correo Electronico"
            autoCorrect={false}
            onChangeText={(text) => setForm({ ...form, email: text })}
            keyboardType="email-address"
          />
          <ThemedTextInput
            placeholder="Telefono"
            autoCorrect={false}
            keyboardType="phone-pad"
            onChangeText={(text) => setForm({ ...form, phone: text })}
          />
        </ThemeCard>

        <ThemeCard className="my-2">
          <ThemeText>
            {JSON.stringify(form, null, 2)}
          </ThemeText>
        </ThemeCard>
        <ThemeCard className="my-2">
          <ThemeText>
            {JSON.stringify(form, null, 2)}
          </ThemeText>
        </ThemeCard>
        <ThemeCard className="my-2">
          <ThemeText>
            {JSON.stringify(form, null, 2)}
          </ThemeText>
        </ThemeCard>
        <ThemeCard className="my-2">
          <ThemeText>
            {JSON.stringify(form, null, 2)}
          </ThemeText>
        </ThemeCard>
        <ThemeCard className="my-2">
          <ThemeText>
            {JSON.stringify(form, null, 2)}
          </ThemeText>
        </ThemeCard>
        <ThemeCard className="my-2">
          <ThemeText>
            {JSON.stringify(form, null, 2)}
          </ThemeText>
        </ThemeCard>
        <ThemeCard className="my-2">
          <ThemeText>
            {JSON.stringify(form, null, 2)}
          </ThemeText>
        </ThemeCard>
        <ThemeCard className="my-2">
          <ThemeText>
            {JSON.stringify(form, null, 2)}
          </ThemeText>
        </ThemeCard>

        <ThemeCard className="mb-4">
          <ThemedTextInput
            placeholder="Telefono"
            autoCorrect={false}
            keyboardType="phone-pad"
            onChangeText={(text) => setForm({ ...form, phone: text })}
          />
        </ThemeCard>
      </ThemeView>
    </ScrollView>
    </KeyboardAvoidingView>
  );
};
export default TextInputsScreen;
