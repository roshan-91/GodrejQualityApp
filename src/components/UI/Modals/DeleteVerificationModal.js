import React from 'react'
import {Image, StyleSheet, Text, View} from 'react-native'
import Modal from 'react-native-modal'
import PrimaryButton from '../PrimaryButton'
import PrimaryText from '../PrimaryText'
import {LinearGradient} from 'react-native-linear-gradient'
import GlobalStyle, {neoFontFamily, size} from '../../../constants/GlobalStyle'
import {colors, fullHeight, platformAndroid} from '../../../utils/theme'

const DeleteVerificationModal = ({
  isVisible,
  onYesPress,
  onNoPress,

}) => {
  return (
    <Modal
      isVisible={isVisible}
      backdropOpacity={0.5}
      style={styles.modal}
      animationIn='zoomInUp'
      animationOut='zoomOutDown'
      animationInTiming={800}
      animationOutTiming={800}
      useNativeDriver={true}>
      <View style={styles.modalContent}>
        <View style={styles.modalContainer}>
            <Image source={require('../../../assets/images/warning.png')} style={{ alignSelf:'center',height:44, width:44, objectFit:'contain'}}/>
            
          <PrimaryText isCenter isSemiBold>
            Are you sure you want to delete all your downloaded offline data?
            
          </PrimaryText>
          <View style={styles.buttonContainer}>
            <PrimaryButton
              title='Yes, Delete it'
              buttonStyles={styles.ErrorButton}
              textStyles={styles.buttonText}
              onPress={onYesPress}
            />
            <PrimaryButton
              title='Cancel'
              buttonStyles={styles.button}
              textStyles={styles.buttonText }
              textColor={colors.cadmiumRed}
              onPress={onNoPress}
            />
          </View>
        </View>
      </View>
    </Modal>
  )
}

export default DeleteVerificationModal

const styles = StyleSheet.create({
  modal: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    borderRadius: 10,
    overflow: 'hidden',
    width: '100%',
    backgroundColor: colors.white,
  },
  modalContainer: {
    height: fullHeight * 0.28,
    justifyContent: 'space-between',
    paddingVertical: 40,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  image: {
    height: '100%',
    width: '100%',
  },
  buttonContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
  },
  button: {
    width: 92,
    borderWidth: 1.2,
    borderColor: colors.cadmiumRed,
    backgroundColor:colors.transparent,
    padding: 6,
    margin: 4,
  },
  ErrorButton:{ 
    width: 160,
    borderWidth: 1.2,
    backgroundColor: colors.cadmiumRed,
    padding: 6,
    margin: 4,
  borderWidth:1.2,
borderColor:colors.cadmiumRed},
  buttonText: {
    // color: GlobalStyle.Colors.Secondary,
    fontFamily: neoFontFamily.semibold,
    fontSize: size.size_14,
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
})
