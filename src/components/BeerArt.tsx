import React from 'react';
import { Image, View } from 'react-native';
import LinearGradient from './Gradient';
import { Beer } from '../data';
import { imageFor } from '../data/images';
export function BeerArt({
  beer,
  height = 180,
}: {
  beer: Beer;
  height?: number;
}) {
  const source = imageFor(beer.name);
  const dark = /stout|porter|dark|dunkel/i.test(beer.style);
  return source ? (
    <Image
      source={source}
      style={{ width: '100%', height, borderRadius: 15 }}
      resizeMode="cover"
    />
  ) : (
    <LinearGradient
      colors={['#254f36', '#102e20']}
      style={{
        height,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <View
        style={{
          width: height * 0.26,
          height: height * 0.7,
          borderWidth: 3,
          borderColor: '#acabb570',
          backgroundColor: dark ? '#2a140c' : '#c48920',
        }}
      >
        <View style={{ height: '14%', backgroundColor: '#ecddbc' }} />
        <View
          style={{
            width: 4,
            height: '58%',
            margin: 7,
            borderRadius: 3,
            backgroundColor: '#ffffff20',
          }}
        />
      </View>
    </LinearGradient>
  );
}
