import {
  StyleSheet,
  Text,
  View,
  Image,
  Alert,
  Animated,
  Dimensions,
  FlatList,
} from 'react-native';
import {useEffect, useState, useRef} from 'react';

import TestRepo_history_item from './TestRepo_history_item';
import Modal from 'react-native-modal';
import HeaderBottom from '../../UI/HeaderBottom';
import PrimaryText from '../../UI/PrimaryText';
import {colors, fullHeight} from '../../../utils/theme';

import PrimaryButton from '../../UI/PrimaryButton';
import GlobalStyle from '../../../constants/GlobalStyle';

export default function TestRepoHistoryModel({
  isVisible,
  onClosePressed,
  HistoricData,
}) {
  const [HistoricData_final, setHistoricData_final] = useState([]);
  const onCancelPress = () => {
    onClosePressed();
    return;
  };

  useEffect(() => {
    if (
      HistoricData !== undefined &&
      HistoricData !== null &&
      HistoricData !== ''
    ) {
      let tempData = HistoricData?.map((data, index) => {
        return {
          ...data,
          index: index,
        };
      });
      setHistoricData_final(tempData);
      console.log(tempData);
    }
  }, [HistoricData]);

  const renderItem = ({item}) => (
    <View style={{width: '100%', padding: 5}}>
      <TestRepo_history_item item={item} />
    </View>
  );

  return (
    <Modal
      isVisible={isVisible}
      backdropOpacity={0.3}
      onBackdropPress={() => onCancelPress(true)}
      style={styles.modal}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      animationInTiming={800}
      animationOutTiming={800}
      useNativeDriver={true}>
      <View style={styles.modelContainer}>
        <PrimaryText isSemiBold size_16 paddingBottom={20} paddingLeft={24}>
          History Test Repo
        </PrimaryText>
        <HeaderBottom />
        <View style={styles.modalView}>
          <FlatList
            data={HistoricData_final}
            renderItem={renderItem}
            keyExtractor={item => item.index}
            showsVerticalScrollIndicator={false}
          />
          <PrimaryButton
            title="Close"
            buttonStyles={{...styles.button, marginTop: 10}}
            textStyles={{...styles.buttonText}}
            onPress={() => onCancelPress(true)}
          />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  modelContainer: {
    height: 'auto',
    backgroundColor: colors.app_bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingVertical: 16,
  },
  modalView: {
    // backgroundColor: GlobalStyle.Colors.Secondary,

    width: '100%',
    padding: 10,
    alignItems: 'center',
    maxHeight: fullHeight * 0.8,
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
    width: 140,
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
    fontSize: 14,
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
