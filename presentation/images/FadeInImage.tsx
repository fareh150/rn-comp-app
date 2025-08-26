import React from 'react';
import { ActivityIndicator, Image, ImageStyle, StyleProp, View } from 'react-native';

interface Props {
    uri: string;
    style: StyleProp<ImageStyle>;
}

const FadeInImage = ({ uri, style }: Props) => {
  return (
    <View
        style={{
            justifyContent: 'center',
            alignItems: 'center',
        }}
    >
      <ActivityIndicator />
      <Image
        source={{ uri }}
        style={[style]}
      />
    </View>
  )
}

export default FadeInImage