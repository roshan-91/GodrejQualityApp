import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  TouchableOpacity,
  Image,
} from 'react-native'
import {useState} from 'react'
import {neoFontFamily, size} from '../../constants/GlobalStyle'
import PrimaryButton from './PrimaryButton'
import CameraModel from './CameraModel'
import Feather from 'react-native-vector-icons/Feather'
import Modal from 'react-native-modal'
import {colors, sizeRatio} from '../../utils/theme'
import PrimaryText from './PrimaryText'
import HeaderBottom from './HeaderBottom'
import Environment from '../../constants/Environment'
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5'

export default function MultipleImageModel ({
  isVisible,
  onImageSelected,
  onClosePressed,
  defaultImages = [],
  disabled = false,
  mandatory = false,
}) {
  const [isImageModel1Open, setIsImageModel1Open] = useState(false)
  const [isImageModel2Open, setIsImageModel2Open] = useState(false)
  const [isImageModel3Open, setIsImageModel3Open] = useState(false)
  const [selectedImages, setSelectedImages] = useState(defaultImages)

  const onCancelPress = () => {
    onClosePressed()
    return
  }

  const onSavePress = (index, capturedImage) => {
    if (disabled) {
      return
    }
    const updatedImages = [...selectedImages]
    updatedImages[index - 1] = capturedImage
    setSelectedImages(updatedImages)
    onImageSelected(index, capturedImage)
  }

  const renderImagePreview = imageUri => {
    let imagePreview = (
      <View style={styles.cameraItem}>
        <Feather
          name='camera'
          size={30}
          style={{opacity: 0.3}}
          color={colors.black}
        />
      </View>
    )

    if (imageUri) {
      if (imageUri.toString().includes('ContentFiles')) {
        imageUri = Environment.Backend_URL_IMAGE + imageUri
      }

      imagePreview = <Image style={styles.image} source={{uri: imageUri}} />
    }

    return imagePreview
  }

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onCancelPress}
      backdropOpacity={0.3}
      style={styles.modal}
      animationIn='slideInUp'
      animationOut='slideOutDown'
      animationInTiming={800}
      animationOutTiming={800}
      useNativeDriver={true}>
      <View style={styles.modalContainer}>
        <PrimaryText isSemiBold size_16 paddingBottom={20} paddingLeft={24}>
          Add Image
        </PrimaryText>
        <HeaderBottom />

        <View style={styles.modalView}>
          <TouchableOpacity onPress={() => setIsImageModel1Open(true)}>
            {renderImagePreview(selectedImages[0])}
            {mandatory && (
              <FontAwesome5
                name='asterisk'
                style={styles.mandatoryMark}
                size={6}
                color={colors.error}
              />
            )}
            <PrimaryText isCenter paddingTop={12}>
              Image 1
            </PrimaryText>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setIsImageModel2Open(true)}>
            {renderImagePreview(selectedImages[1])}
            <PrimaryText isCenter paddingTop={12}>
              Image 2
            </PrimaryText>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setIsImageModel3Open(true)}>
            {renderImagePreview(selectedImages[2])}
            <PrimaryText isCenter paddingTop={12}>
              Image 3
            </PrimaryText>
          </TouchableOpacity>
        </View>
        <PrimaryButton
          title='Close'
          buttonStyles={{
            ...styles.button,
            ...styles.buttonSecondary,
          }}
          textStyles={{
            ...styles.buttonText,
          }}
          onPress={onCancelPress}
        />
      </View>
      <CameraModel
        isVisible={isImageModel1Open}
        disabled={disabled}
        onClosePressed={() => {
          setIsImageModel1Open(false)
        }}
        defaultImage={defaultImages[0]}
        onImageSelected={image => onSavePress(1, image)}
      />
      <CameraModel
        isVisible={isImageModel2Open}
        disabled={disabled}
        onClosePressed={() => {
          setIsImageModel2Open(false)
        }}
        defaultImage={defaultImages[1]}
        onImageSelected={image => onSavePress(2, image)}
      />
      <CameraModel
        isVisible={isImageModel3Open}
        disabled={disabled}
        onClosePressed={() => {
          setIsImageModel3Open(false)
        }}
        defaultImage={defaultImages[2]}
        onImageSelected={image => onSavePress(3, image)}
      />
    </Modal>
  )
}

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  modalContainer: {
    height: 'auto',
    backgroundColor: colors.app_bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingVertical: 16,
    // paddingHorizontal: 30,
  },
  modalView: {
    borderRadius: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  button: {
    backgroundColor: colors.white,
    marginTop: 8,
    marginBottom: 8,
    borderRadius: 4,
    width: '52%',
    alignSelf: 'center',
    borderColor: colors.btn,
    borderWidth: 2,
  },
  buttonSecondary: {
    backgroundColor: 'transparent',
  },
  buttonText: {
    color: colors.btn,
    fontFamily: 'open-sans-bold',
    fontSize: size.size_14,
    fontFamily: neoFontFamily.semibold,
  },
  cameraItem: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#DBF3FE',
    height: 92,
    width: 92,
    borderRadius: 20,
    borderWidth: 1.2,
    borderColor: colors.info,
    margin: 4,
  },
  image: {
    height: 92,
    width: 92,
    objectFit: 'fill',
    borderRadius: 4,
    borderWidth: 1.2,
    borderColor: colors.info,
  },
  mandatoryMark: {
    position: 'absolute',
    bottom: 12,
    left: 14,
  },
})
