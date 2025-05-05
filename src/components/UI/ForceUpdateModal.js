import React from 'react';
import {ImageBackground, StyleSheet, Text, View} from 'react-native';
import Modal from 'react-native-modal';
import PrimaryButton from './PrimaryButton';
import PrimaryText from './PrimaryText';
import {LinearGradient} from 'react-native-linear-gradient';
import GlobalStyle, {neoFontFamily, size} from '../../constants/GlobalStyle';
import {colors, fullHeight, platformAndroid} from '../../utils/theme';

const ForceUpdateModal = ({
  isVisible = false,
  onYesPress,
  onNoPress,
  forceUpdate = false,
}) => {
  return (
    <Modal
      isVisible={isVisible}
      backdropOpacity={0.5}
      style={styles.modal}
      animationIn="zoomInUp"
      animationOut="zoomOutDown"
      animationInTiming={800}
      animationOutTiming={800}
      useNativeDriver={true}>
      <View style={styles.modalContent}>
        <ImageBackground
          source={require('../../assets/images/update.jpg')}
          imageStyle={styles.image}>
          <LinearGradient
            colors={[
              'rgba(0, 0, 0, 0.9)',
              'rgba(0, 0, 0, 0.7)',
              'rgba(0, 0, 0, 0.5)',
              'transparent',
            ]}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            style={styles.gradientOverlay}
          />
          <View style={styles.modalContainer}>
            <PrimaryText isCenter isSemiBold isWhite>
              A new version of the app is available. To ensure the latest
              updates are applied correctly, please uninstall and reinstall the
              app to avoid any cache-related issues. Update it now from the{' '}
              {platformAndroid ? 'Play Store' : 'App Store'} to enjoy the latest
              enhancements.
            </PrimaryText>

            <View style={styles.buttonContainer}>
              <PrimaryButton
                title="Update Now"
                buttonStyles={styles.button}
                textStyles={styles.buttonText}
                onPress={onYesPress}
              />
              {!forceUpdate && (
                <PrimaryButton
                  title="Later"
                  buttonStyles={styles.button}
                  textStyles={styles.buttonText}
                  onPress={onNoPress}
                />
              )}
            </View>
          </View>
        </ImageBackground>
      </View>
    </Modal>
  );
};

export default ForceUpdateModal;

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
    width: 120,
    borderWidth: 1.2,
    borderColor: colors.btn,
    padding: 6,
    margin: 4,
  },
  buttonText: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: neoFontFamily.semibold,
    fontSize: size.size_14,
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
});
