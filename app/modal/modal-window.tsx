import ThemeText from '@/presentation/shared/ThemeText'
import ThemeView from '@/presentation/shared/ThemeView'
import React from 'react'

const ModalScreen = () => {
  return (
    <ThemeView className='justify-center items-center flex-1' bgColor='#A52182'>
      <ThemeText>Hola soy un modal</ThemeText>
    </ThemeView>
  )
}

export default ModalScreen