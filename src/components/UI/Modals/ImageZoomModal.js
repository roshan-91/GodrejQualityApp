import React, {useRef} from 'react';
import {Image, StyleSheet, Text, View, Animated} from 'react-native';
import Modal from 'react-native-modal';
import PrimaryButton from '../PrimaryButton';

import GlobalStyle, {neoFontFamily, size} from '../../../constants/GlobalStyle';
import {colors, fullHeight, platformAndroid} from '../../../utils/theme';
import ReactNativeZoomableView from '@openspacelabs/react-native-zoomable-view/src/ReactNativeZoomableView';
import {flexbox} from 'native-base/lib/typescript/theme/styled-system';

const ImageZoomModel = ({isVisible, onYesPress, setIsVisible, itemData}) => {
  //  For Zoom View
  const zoomAnimatedValue = useRef(new Animated.Value(1)).current;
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
        <View style={styles.modalContainer}>
          <ReactNativeZoomableView
            style={{}}
            maxZoom={30}
            initialZoom={1}
            zoomAnimatedValue={zoomAnimatedValue}>
            <Image
              source={{uri: itemData}}
              style={{
                height: '100%',
                width: '100%',
                objectFit: 'contain',
              }}
            />
          </ReactNativeZoomableView>

          <View style={styles.buttonContainer}>
            <PrimaryButton
              title="Close"
              buttonStyles={styles.button}
              textStyles={styles.buttonText}
              textColor={colors.cadmiumRed}
              onPress={setIsVisible}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ImageZoomModel;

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
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 8,
    height: fullHeight * 0.6,
    width: '100%',
  },
  image: {
    height: '100%',
    width: '100%',
  },
  buttonContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'flex-end',
    marginVertical: 12,
  },
  button: {
    width: 92,
    borderWidth: 1.2,
    borderColor: colors.green,
    backgroundColor: colors.transparent,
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
});
