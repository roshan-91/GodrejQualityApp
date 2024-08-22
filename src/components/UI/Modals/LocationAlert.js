import React, { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Modal from 'react-native-modal';
import PrimaryButton from '../PrimaryButton';
import PrimaryText from '../PrimaryText';
import { colors, fullHeight } from '../../../utils/theme';
import { neoFontFamily, size } from '../../../constants/GlobalStyle';

const LocationAlert = () => {
  const [isVisible , setIsVisible]= useState(true);
  return (
    <Modal
      isVisible={isVisible}
      backdropOpacity={0.5}
      style={styles.modal}
      animationIn='zoomInUp'
      animationOut='zoomOutDown'
      animationInTiming={800}
      animationOutTiming={800}
      useNativeDriver={false}>
      <View style={styles.modalContent}>
        <View style={styles.modalContainer}>
          <Image
            source={require('../../../assets/images/location.png')}
            style={styles.image}
          />
          <PrimaryText isCenter isSemiBold>
            Your live location is now being captured.
          </PrimaryText>
          <View style={styles.buttonContainer}>
            <PrimaryButton
              title='Ok'
              buttonStyles={styles.ErrorButton}
              textStyles={styles.buttonText}
              onPress={() => setIsVisible(false)}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default LocationAlert;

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
    alignSelf: 'center',
    height: 60,
    width: 60,
    objectFit: 'contain',
  },
  buttonContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
  },
  ErrorButton: {
    width: 160,
    backgroundColor: colors.btn,
    padding: 6,
    margin: 4,
  },
  buttonText: {
    fontFamily: neoFontFamily.semibold,
    fontSize: size.size_14,
  },
});
