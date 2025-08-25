import { useThemeColor } from '@/hooks/useThemeColor';
import React from 'react';
import { Platform, Pressable, Switch, View } from 'react-native';
import ThemeText from './ThemeText';

interface Props {
    text?: string;
    value:boolean;
    className?: string;

    onValueChange: (value: boolean) => void;
}

const isAndroid = Platform.OS === 'android';

const ThemeSwitch = ({ text, value, className, onValueChange }: Props) => {

    const switchActiveColor = useThemeColor({}, 'primary');

  return (
    <Pressable
        className={`flex flex-row mx-2 items-center justify-between active:opacity-80 ${className}`}
        onPress={ () => onValueChange(!value) }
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
            thumbColor={ isAndroid ? switchActiveColor : '' }
            //ios_backgroundColor={ value ? 'green' : 'red'}
            trackColor={{
                false: 'grey',
                true: switchActiveColor
            }}
        />
    </Pressable>
  )
}

export default ThemeSwitch