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
import GlobalStyle from '../../constants/GlobalStyle';
import PrimaryButton from '../UI/PrimaryButton';
import WIRHistory_Item from './WIRHistory_Item';
import Modal from 'react-native-modal';
import { colors, fullHeight } from '../../utils/theme';
import PrimaryText from '../UI/PrimaryText';
import HeaderBottom from '../UI/HeaderBottom';

export default function WIRHistoryModel({
  isVisible,
  onClosePressed,
  HistoricData,
}) {
  const [HistoricData_final, setHistoricData_final] = useState([]);


  const onCancelPress = () => {
    onClosePressed();
    return;
  };

  if (HistoricData_final==[]) {
    return (
      <Modal
      isVisible={isVisible}
      onBackdropPress={() => onCancelPress(true)}
      backdropOpacity={0.3}
      style={styles.modal}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      animationInTiming={800}
      animationOutTiming={800}
      useNativeDriver={true}>
        <View style={styles.modelContainer}>
        <PrimaryText isSemiBold size_16 paddingBottom={20} paddingLeft={24}>
         History
        </PrimaryText>
        <HeaderBottom />
          <View style={styles.modalView}>
            <PrimaryText  isSemiBold paddingTop={12}>No Historical Data Available</PrimaryText>
          </View>
        </View>
      </Modal>
    );
  }

  // HistoricData = HistoricData.map((data, index) => {
  //     return {
  //         ...data,
  //         index: index,
  //     };
  // });

  useEffect(() => {
    if (HistoricData) {
    
      
      let tempData = HistoricData.map((data, index) => {
        return {
          ...data,
          index: index,
        };
      });

      setHistoricData_final(tempData);
    }
  }, [HistoricData]);


  const renderItem = ({item}) => (
    <View style={{width: '100%', flex: 2, padding: 5}}>
      <WIRHistory_Item item={item} />
    </View>
  );

  return (
    <Modal
    isVisible={isVisible}
    onBackdropPress={() => onCancelPress(true)}
    backdropOpacity={0.3}
    style={styles.modal}
    animationIn="slideInUp"
    animationOut="slideOutDown"
    animationInTiming={800}
    animationOutTiming={800}
    useNativeDriver={true}>
      <View style={styles.modelContainer}>
      <PrimaryText isSemiBold size_16 paddingBottom={20} paddingLeft={24}>
         History
        </PrimaryText>
        <HeaderBottom />
        <View style={styles.modalView}>
          <FlatList
            data={HistoricData_final}
            renderItem={renderItem}
            keyExtractor={item => item.index}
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
   maxHeight:fullHeight*0.8
  
   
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
    width: '100%',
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
    fontSize: 20,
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
