import { StyleSheet, Text, View, Modal, Image, Alert, Animated, Dimensions } from 'react-native';
import Environment from './../../constants/Environment';


export default function ImageViewer({ imagePath, style }) {
    let imageURI = imagePath;
    if (imageURI && imageURI.toString().includes('ContentFiles')) {
        imageURI = Environment.Backend_URL_IMAGE +  imageURI;
  
    }

    return <Image style={style} source={{ uri: imageURI }} />;
}
