import {
  StyleSheet,
  Text,
  View,
  Image,
  Alert,
  Animated,
  Dimensions,
} from 'react-native';
import {useEffect, useState, useRef} from 'react';
import Environment from './../../constants/Environment';
import GlobalStyle, {neoFontFamily, size} from '../../constants/GlobalStyle';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import Modal from 'react-native-modal';

import PrimaryButton from './PrimaryButton';
import ReactNativeZoomableView from '@openspacelabs/react-native-zoomable-view/src/ReactNativeZoomableView';
import {requestCameraPermission} from '../../utils/permissions';
import {colors, fullHeight} from '../../utils/theme';
import PrimaryText from './PrimaryText';
import {handleError} from '../../utils/flashMsg';
import * as ImageCompressor from 'react-native-compressor';

export default function CameraModel({
  isVisible,
  onImageSelected,
  onClosePressed,
  defaultImage,
  disabled = false,
}) {
  // const [getCameraPermission, ImagePicker] = usePermission();

  const [capturedImage, setCapturedImage] = useState(defaultImage || '');

  //  For Zoom View
  const zoomAnimatedValue = useRef(new Animated.Value(1)).current;

  const onCameraPress = async () => {
    let res = await requestCameraPermission();
    if (!res) {
      handleError(
        'Error',
        'Something went Wrong. Please set Camera permission manually.',
      );
      return;
    }
    if (disabled) {
      return;
    }
    let options = {
      saveToPhotos: true,
      storageOptions: {
        skipBackup: true,
        path: 'images',
      },
    };

    const image = await launchCamera(options);
    if (image.didCancel !== true) {
      const uri = image.assets[0].uri;
      const fileExtension = uri.split('.').pop().toLowerCase();
      const result = await ImageCompressor.Image.compress(uri);

      if (
        fileExtension === 'jpg' ||
        fileExtension === 'jpeg' ||
        fileExtension === 'png'
      ) {
        setCapturedImage(result);
      } else {
        Alert.alert('Error', 'Only JPG, JPEG, and PNG files are accepted.');
      }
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
      const uri = image.assets[0].uri;
      const fileExtension = uri.split('.').pop().toLowerCase();

      const result = await ImageCompressor.Image.compress(uri);

      if (
        fileExtension === 'jpg' ||
        fileExtension === 'jpeg' ||
        fileExtension === 'png'
      ) {
        setCapturedImage(result);
      } else {
        Alert.alert('Error', 'only .jpg .jpeg and .png are supported');
      }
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
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <PrimaryText
        isCenter
        paddingTop={20}
        size_16
        isSemiBold
        isColor={colors.pri}>
        No Image Capture Yet
      </PrimaryText>
    </View>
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

    imagePreview = <Image style={styles.image} source={{uri: imageURI}} />;
  }

  return (
    <Modal
      isVisible={isVisible}
      //   onBackdropPress={onCancelPress}
      backdropOpacity={0.6}
      style={styles.modal}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      animationInTiming={800}
      animationOutTiming={800}
      useNativeDriver={true}>
      <View style={styles.modelContainer}>
        <View style={styles.modalView}>
          <View style={styles.container}>
            <View style={styles.box}>
              <ReactNativeZoomableView
                maxZoom={30}
                initialZoom={1}
                zoomAnimatedValue={zoomAnimatedValue}>
                <View style={styles.contents}>{imagePreview}</View>
              </ReactNativeZoomableView>
            </View>
          </View>
          {!disabled && (
            <View>
              <View style={styles.buttonContainer}>
                <PrimaryButton
                  title="Gallery"
                  buttonStyles={{...styles.button, ...styles.buttonSecondary}}
                  textStyles={{...styles.buttonText, color: colors.btn}}
                  onPress={onGalleryPress}
                />
                <PrimaryButton
                  title="Camera"
                  buttonStyles={{...styles.button, ...styles.buttonSecondary}}
                  textStyles={{...styles.buttonText, color: colors.btn}}
                  onPress={onCameraPress}
                />
              </View>
              <View style={styles.buttonContainer}>
                <PrimaryButton
                  title="Cancel"
                  buttonStyles={{...styles.button, ...styles.buttonRed}}
                  textStyles={{
                    ...styles.buttonText,
                    color: GlobalStyle.Colors.Error,
                  }}
                  onPress={onCancelPress}
                />
                <PrimaryButton
                  title="Save Image"
                  buttonStyles={{
                    ...styles.button,
                    borderColor: GlobalStyle.Colors.Accent,
                  }}
                  textStyles={styles.buttonText}
                  onPress={onSavePress}
                />
              </View>
            </View>
          )}
          {disabled && (
            <PrimaryButton
              title="Close"
              buttonStyles={{...styles.button}}
              textStyles={{...styles.buttonText}}
              onPress={onCancelPress}
            />
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'center',
    alignItems: 'center',
    margin: 0,
  },

  modelContainer: {
    height: fullHeight * 0.52,
    justifyContent: 'center',
    alignItems: 'center',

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
    width: 120,
    borderWidth: 1,
  },
  buttonSecondary: {
    backgroundColor: 'transparent',
    borderColor: colors.btn,
    marginBottom: 12,
    margin: 4,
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
    fontFamily: neoFontFamily.semibold,
    fontSize: size.size_14,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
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
