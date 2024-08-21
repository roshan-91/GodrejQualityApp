import React, {useEffect, useState } from 'react'
import {Image, StyleSheet, Text, View , Linking , BackHandler} from 'react-native'
import Modal from 'react-native-modal'
import PrimaryButton from '../PrimaryButton'
import PrimaryText from '../PrimaryText'

import GlobalStyle, {neoFontFamily, size} from '../../../constants/GlobalStyle'
import {colors, fullHeight, platformAndroid} from '../../../utils/theme'
import DeviceInfo from 'react-native-device-info'
import { Stack } from 'native-base'

const LocationCheckerModal = () => {
  const [isVisible, setVisible] = useState(false)
  const res =  DeviceInfo.isLocationEnabled()
  const handleOpenSetting = () => {
    if (Platform.OS === 'ios') {
     
        BackHandler.exitApp();
    } else if (Platform.OS === 'android') {
      
      Linking.sendIntent('android.settings.SETTINGS')
    }
  }

  useEffect(() => {
    const checkLocation = () => {
      // Check if location is enabled and update the visibility of the modal
      DeviceInfo.isLocationEnabled().then(enabled => {
        setVisible(!enabled);
      }).catch(err => {
        console.error('Error checking location status: ', err);
      });
    };

    checkLocation();
  }, []);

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
          <Image
            source={require('../../../assets/images/loff.png')}
            style={{
              alignSelf: 'center',
              height: 60,
              width: 60,
              objectFit: 'contain',
            }}
          />

          <PrimaryText isCenter isSemiBold>
          We need access to your location to provide you with accurate results. Please enable location services in your device settings.
          </PrimaryText>
          <View style={styles.buttonContainer}>
            <PrimaryButton
              title='Ok'
              buttonStyles={styles.ErrorButton}
              textStyles={styles.buttonText}
              onPress={() => handleOpenSetting(false)}
            />
          </View>
        </View>
      </View>
    </Modal>
  )
}

export default LocationCheckerModal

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
    backgroundColor: colors.transparent,
    padding: 6,
    margin: 4,
  },
  ErrorButton: {
    width: 160,

    backgroundColor: colors.error,
    padding: 6,
    margin: 4,
  },
  buttonText: {
    // color: GlobalStyle.Colors.Secondary,
    fontFamily: neoFontFamily.semibold,
    fontSize: size.size_14,
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
})
