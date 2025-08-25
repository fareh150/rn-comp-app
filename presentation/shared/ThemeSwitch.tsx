import React from 'react';
import { Pressable, Switch, View } from 'react-native';
import ThemeText from './ThemeText';

interface Props {
    text?: string;
    value:boolean;
    className?: string;

    onValueChange: (value: boolean) => void;
}

const ThemeSwitch = ({ text, value, className, onValueChange }: Props) => {
  return (
    <Pressable
        className={`flex flex-row items-center justify-between active:opacity-80 ${className}`}
    >
        {
            text 
            ? <ThemeText type='h2' className='mb-1'>
                {text}
            </ThemeText> 
            : <View />
        }
        <Switch
            value={value}
            onValueChange={onValueChange}
        />
    </Pressable>
  )
}

export default ThemeSwitch