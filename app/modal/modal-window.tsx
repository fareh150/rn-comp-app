import ThemeButton from '@/presentation/shared/ThemeButton'
import ThemeText from '@/presentation/shared/ThemeText'
import ThemeView from '@/presentation/shared/ThemeView'
import { router } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import React from 'react'
import { Platform } from 'react-native'

const ModalScreen = () => {
  return (
    <ThemeView className='justify-center items-center flex-1' bgColor='#A52182'>
      <ThemeText>Hola soy un modal</ThemeText>

      <ThemeButton
        className='my-4'
        onPress={() => {router.push('/modal/modal-window-2')}}
      >
        otro modal
      </ThemeButton>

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