import ThemeText from '@/presentation/shared/ThemeText'
import ThemeView from '@/presentation/shared/ThemeView'
import { StatusBar } from 'expo-status-bar'
import React from 'react'
import { Platform } from 'react-native'

const ModalScreen = () => {
  return (
    <ThemeView className='justify-center items-center flex-1' bgColor='#A52182'>
      <ThemeText>Hola soy un modal</ThemeText>

      <StatusBar
        style={ Platform.OS === 'ios' ? 'light' : 'auto' }
      />
    </ThemeView>
  )
}

export default ModalScreen