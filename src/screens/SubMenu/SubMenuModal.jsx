import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Button,
  TouchableWithoutFeedback,
} from 'react-native';
import Modal from 'react-native-modal';
import {colors, fullWidth} from '../../utils/theme';
import MenuItem from '../../components/UI/MenuItem';
import {useSelector} from 'react-redux';
import {useNavigation, useRoute} from '@react-navigation/native';
import PrimaryText from '../../components/UI/PrimaryText';
import LinearGradient from 'react-native-linear-gradient';
import SubMenuItem from '../../components/UI/SubMenuItem';
import useSubMenu from './useSubMenu';
import Loader from '../../components/UI/Loader';

const SubMenuModal = ({
  modalData = [],
  modalVisible = false,
  setModalVisible,
}) => {
  const route = useRoute();
  const navigation = useNavigation();

  const [onMenuPress, SessionData, isDataLoading, loadingDataText , menuTitle] = useSubMenu(
    route,
    navigation,
  );


  const onSubMenuPress = item => {


    if (item?.IsFunction === undefined) {
      setModalVisible(false);
    }

    onMenuPress(item);
  };
  

  return (
    <Modal
      isVisible={modalVisible}
      onBackdropPress={() => setModalVisible(false)}
      style={styles.modal}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      animationInTiming={800}
      animationOutTiming={800}
      useNativeDriver={true}>
      <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
        <View style={styles.modalContent}>
          <View>
            <PrimaryText isBold size_16 paddingBottom={12} paddingLeft={32}>
              {modalData?.MenuTitle}
            </PrimaryText>
            <LinearGradient
              colors={[colors.pri, colors.green, colors.info]}
              style={styles.gradientBorder}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
            />
            {modalData?.menuItems?.map((menuItem, index) => {
              const jsxData = (
                <SubMenuItem
                  // temp={isDataLoading}
                  navigation={navigation}
                  key={menuItem?.Id}
                  menuData={menuItem}
                  onPressHandler={onSubMenuPress.bind(this, menuItem)}
                />
              );

              if (!menuItem?.Access) {
                return jsxData;
              }
              if (menuItem.Access.includes(SessionData.Category)) {
                return jsxData;
              }
            })}
          </View>
        </View>
      </TouchableWithoutFeedback>
      <Loader loading={isDataLoading} loadingText={'Data is loading please wait.'} />
    </Modal>
  );
};

export default SubMenuModal;

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  modalContent: {
    backgroundColor: 'white',
    paddingVertical: 22,
    borderTopLeftRadius: 17,
    borderTopRightRadius: 17,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    // height: 300,
    width: fullWidth,
  },
  gradientBorder: {
    // position: 'absolute',
    // left: -12,
    // right: -12,
    // bottom: 0,
    height: 4,
    marginTop: 8,
    borderColor: colors.transparent,
  },
});
