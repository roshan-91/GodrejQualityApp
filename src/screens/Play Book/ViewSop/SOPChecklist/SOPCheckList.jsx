import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {useSOPChecklist} from './useSOPCheckList';
import SafeView from '../../../../components/UI/SafeView';
import Header from '../../../../components/UI/Header';
import PrimaryText from '../../../../components/UI/PrimaryText';
import {colors} from '../../../../utils/theme';
import PrimaryRadioList from '../../../../components/UI/PrimaryRadioList';
import GlobalStyle, { neoFontFamily } from '../../../../constants/GlobalStyle';
import PrimaryButton from '../../../../components/UI/PrimaryButton';
import PrimaryInput from '../../../../components/UI/PrimaryInput';

const SOPCheckList = ({route, navigation}) => {
  const [isDataLoading, checkListData, itemData , handleSave , onTextChanged] = useSOPChecklist(
    route,
    navigation,
  );
  let initialOptions = ['PASS', 'FAIL', 'NA'];
  const [options, setOptions] = useState(initialOptions);

  const renderItem = ({item, index}) => {
    return (
      <View style={styles.itemContainer}>
        <View style={styles.titleContainer}>
          <View style={{flex: 1}}>
            <PrimaryText isSemiBold style={{...styles.title}}>
              {index + 1}. {item.checklist}
            </PrimaryText>
          </View>
        </View>
        <View style={{flexDirection: 'row'}}>
          <PrimaryRadioList options={options} />
        </View>

        <TextInput
          placeholder="Client Remarks"
          autoCapitalize="sentences"
          //autoComplete= 'email'
          autoCorrect={true}
          keyboardType="default"
          selectionColor="#AAA"
          style={styles.inputTextBox}
          defaultValue={checkListData.PMCDescription}
          // onChangeText={onPMCDescriptionChange}
        />
      </View>
    );
  };

  return (
    <SafeView style={styles.root}>
      <Header title={'SOP Check List'} />
      <View style={styles.emailContainer}>
        <PrimaryText paddingLeft={8} isColor={colors.pri} isSemiBold>Email : </PrimaryText>
        <TextInput placeholder='Enter Your Email.' style={styles.placeholder} onChangeText={e =>onTextChanged("Email", e)} />
      </View>
      <View style={styles.container}>
        <FlatList
          data={checkListData}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
        />
      </View>
      <View style={styles.buttonContainer}>
      
      <PrimaryButton title="save" onPress={handleSave} />
      </View>
    </SafeView>
  );
};

export default SOPCheckList;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingBottom: 40,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  emailContainer:{
    flexDirection:"row", 
    marginHorizontal:16,
    marginTop:12,
    backgroundColor:colors.blue_grey_100,
    height:40 , 
    alignItems:'center', 
    borderRadius:4

  },
  placeholder:{
    paddingLeft:8 , 
    fontFamily:neoFontFamily.semibold,
    color:colors.black,
    flex:1

  },
  container: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingBottom: 80,
  },
  itemContainer: {
    marginBottom: 12,
  },
  titleContainer: {
    paddingVertical: 0,
    marginBottom: 15,
    borderRadius: 5,
  },
  inputTextBox: {
    borderBottomColor: GlobalStyle.Colors.Primary,
    // borderBottomWidth: 1,
    color: GlobalStyle.Colors.Primary,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 4,
    marginTop: 10,
    fontSize: 14,
    backgroundColor: colors.white,
  },
  buttonContainer: {
    // width: '80%',
    position: 'absolute',
    bottom: 20,
    left: '10%',
    right:"10%",
    // transform: [{ translateX: -0.5 * 80 }]
  },
});
