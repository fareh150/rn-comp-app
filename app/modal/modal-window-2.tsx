import ThemeButton from '@/presentation/shared/ThemeButton'
import ThemeText from '@/presentation/shared/ThemeText'
import ThemeView from '@/presentation/shared/ThemeView'
import { router } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import React from 'react'
import { Platform } from 'react-native'

const ModalScreen = () => {
  return (
    <ThemeView className='justify-center items-center flex-1' bgColor='#1E824C'>
      <ThemeText>Hola soy otro modal</ThemeText>

      <ThemeButton
        onPress={() => {router.dismiss()}} //router.back()
      >
        Cerrar
      </ThemeButton>



      <StatusBar
        style={ Platform.OS === 'ios' ? 'light' : 'auto' }
      />
    </ThemeView>
  )
}

export default ModalScreen