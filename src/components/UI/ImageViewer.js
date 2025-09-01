import React from 'react';
import {Image, StyleSheet} from 'react-native';
import Environment from './../../constants/Environment';

export default function ImageViewer({imagePath, style}) {
  if (!imagePath) return null;

  const isServerImage = imagePath.includes('ContentFiles');
  const imageURI = isServerImage
    ? `${Environment.Backend_URL_IMAGE}${imagePath}`
    : imagePath;

  return <Image style={style} source={{uri: imageURI}} />;
}
