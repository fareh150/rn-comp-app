import React, { useState } from 'react';
import { ActivityIndicator, Image, ImageStyle, StyleProp, View } from 'react-native';

interface Props {
    uri: string;
    style: StyleProp<ImageStyle>;
}

const FadeInImage = ({ uri, style }: Props) => {

    const [isLoading, setIsLoading] = useState(true);

  return (
    <View
        style={{
            justifyContent: 'center',
            alignItems: 'center',
        }}
    >
      {isLoading && (
        <ActivityIndicator 
          size={40}
          color={'grey'}
          style={{ position: 'absolute' }}
        />
      )}
      <Image
        source={{ uri }}
        style={[style]}
        onLoadEnd={() => setIsLoading(false)}
      />
    </View>
  )
}

export default FadeInImage