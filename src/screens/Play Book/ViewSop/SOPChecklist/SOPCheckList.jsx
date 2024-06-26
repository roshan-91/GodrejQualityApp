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
import GlobalStyle from '../../../../constants/GlobalStyle';
import PrimaryButton from '../../../../components/UI/PrimaryButton';

const SOPCheckList = ({route, navigation}) => {
  const [isDataLoading, checkListData, itemData] = useSOPChecklist(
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
            <Text style={{...styles.title}}>
              {index + 1}. {item.checklist}
            </Text>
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

      <View style={styles.container}>
        <FlatList
          data={checkListData}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
        />
      </View>
      <PrimaryButton />
    </SafeView>
  );
};

export default SOPCheckList;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingBottom: 80,
  },
  container: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingBottom: 120,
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
});
