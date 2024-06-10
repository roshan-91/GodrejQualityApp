import { StyleSheet, Text, View, Modal, Image, Alert, Animated, Dimensions } from 'react-native';
import { useEffect, useState, useRef } from 'react';
import Environment from './../../constants/Environment';
import GlobalStyle from '../../constants/GlobalStyle';
import  {launchCamera, launchImageLibrary} from 'react-native-image-picker';

import PrimaryButton from './PrimaryButton';
import ReactNativeZoomableView from '@openspacelabs/react-native-zoomable-view/src/ReactNativeZoomableView';
import { requestCameraPermission } from '../../utils/permissions';


export default function CameraModel({ isVisible, onImageSelected, onClosePressed, defaultImage, disabled = false }) {
    // const [getCameraPermission, ImagePicker] = usePermission();
    const [capturedImage, setCapturedImage] = useState(defaultImage || '');

    //  For Zoom View
    const zoomAnimatedValue = useRef(new Animated.Value(1)).current;

    const onCameraPress = async () => {
        let res = await requestCameraPermission()
        console.log(res)
       


        if (disabled) {
            return;
        }
        let options = {
            storageOptions: {
              skipBackup: true,
              path: 'images',
            },
          };
      
          const image = await launchCamera(options);



        if (image.didCancel !== true) {
            setCapturedImage(image.assets[0].uri);
        }
    };
   

    const onGalleryPress = async () => {
        if (disabled) {
            return;
        }
        
        let options = {
            storageOptions: {
              skipBackup: true,
              path: 'images',
            },
          };
      
          const image = await launchImageLibrary(options);

          if (image.didCancel !== true) {
            setCapturedImage(image.assets[0].uri);
        }
    };

    const onCancelPress = () => {
        if (capturedImage.trim().length === 0 || capturedImage === defaultImage) {
            onClosePressed();
            return;
        }
        Alert.alert('Are your sure?', 'Are you sure you want to Cancel ?', [
            {
                text: 'Yes',
                onPress: () => {
                    setCapturedImage(defaultImage || '');
                    onClosePressed();
                },
            },
            {
                text: 'No',
            },
        ]);
    };

    const onSavePress = () => {
        if (disabled) {
            return;
        }
        onImageSelected(capturedImage);
        onClosePressed();
    };

  

    let imagePreview = (
        <Text style={{ fontSize: 20, textAlign: 'center', marginTop: 50, fontFamily: 'open-sans-bold' }}>
            No Image Captured Yet.{'\n'}
            {'\n'}Click On Gallery Or Camera{'\n'}To Get Image
        </Text>
    );
    if (capturedImage) {
        let imageURI = capturedImage;
        if (imageURI.toString().includes('ContentFiles')) {
            imageURI = Environment.Backend_URL_IMAGE + imageURI;
        }

        // imageBaseData = getImageFromBase64(imageURI).then((imageBaseData) => {
        //     console.log(imageBaseData);
        //     console.log('---- `IMAGE DATA');
        //     imagePreview = <Image style={styles.image} source={{ uri: imageBaseData }} />;
        // });

        imagePreview = <Image style={styles.image} source={{ uri: imageURI }} />;
    }

    return (
        <Modal animationType="slide" onRequestClose={onCancelPress} transparent={false} visible={isVisible}>
            <View style={styles.modelContainer}>
                <View style={styles.modalView}>
                    <View style={styles.container}>
                        <View style={styles.box}>
                            <ReactNativeZoomableView maxZoom={30} initialZoom={1} zoomAnimatedValue={zoomAnimatedValue}>
                                <View style={styles.contents}>{imagePreview}</View>
                            </ReactNativeZoomableView>
                        </View>
                    </View>
                    {!disabled && (
                        <View>
                            <View style={styles.buttonContainer}>
                                <PrimaryButton
                                    title="Gallery"
                                    buttonStyles={{ ...styles.button, ...styles.buttonSecondary }}
                                    textStyles={{ ...styles.buttonText, color: GlobalStyle.Colors.Accent }}
                                    onPress={onGalleryPress}
                                />
                                <PrimaryButton
                                    title="Camera"
                                    buttonStyles={{ ...styles.button, ...styles.buttonSecondary }}
                                    textStyles={{ ...styles.buttonText, color: GlobalStyle.Colors.Accent }}
                                    onPress={onCameraPress}
                                />
                            </View>
                            <View style={styles.buttonContainer}>
                                <PrimaryButton
                                    title="Cancel"
                                    buttonStyles={{ ...styles.button, ...styles.buttonRed }}
                                    textStyles={{ ...styles.buttonText, color: GlobalStyle.Colors.Error }}
                                    onPress={onCancelPress}
                                />
                                <PrimaryButton
                                    title="Save Image"
                                    buttonStyles={styles.button}
                                    textStyles={styles.buttonText}
                                    onPress={onSavePress}
                                />
                            </View>
                        </View>
                    )}
                    {disabled && (
                        <PrimaryButton
                            title="Close"
                            buttonStyles={{ ...styles.button }}
                            textStyles={{ ...styles.buttonText }}
                            onPress={onCancelPress}
                        />
                    )}
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    modelContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#DDD',
        paddingVertical: 30,
        paddingHorizontal: 30,
    },
    modalView: {
        backgroundColor: GlobalStyle.Colors.Secondary,
        borderRadius: 10,
        flex: 1,
        width: '100%',
        padding: 10,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.9,
        shadowRadius: 4,
        elevation: 5,
    },
    imageContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        borderRadius: 10,
        marginBottom: 10,
    },
    buttonContainer: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-around',
    },
    button: {
        backgroundColor: GlobalStyle.Colors.Accent,
        marginTop: 5,
        marginBottom: 5,
        borderRadius: 3,
        width: '45%',
        alignSelf: 'center',
        borderColor: GlobalStyle.Colors.Accent,
        borderWidth: 2,
    },
    buttonSecondary: {
        backgroundColor: 'transparent',
    },
    buttonRed: {
        backgroundColor: 'transparent',
        borderColor: GlobalStyle.Colors.Error,
    },
    buttonRedText: {
        color: GlobalStyle.Colors.Error,
    },
    buttonText: {
        color: GlobalStyle.Colors.Secondary,
        fontFamily: 'open-sans-bold',
        fontSize: 18,
    },
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 0,
    },
    contents: {
        flex: 1,
        alignSelf: 'stretch',
    },
    box: {
        borderWidth: 0,
        flexShrink: 1,
        height: Dimensions.get('window').height,
        width: Dimensions.get('window').width - 75,
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
});
